import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { RegisterSchema, LoginSchema, ClaimKeySchema, TapSchema } from '@marginal/shared';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = Number(process.env.PORT ?? 3000);
const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

app.use(cors());
app.use(express.json());

// --- Middleware ---
const authenticate = (req: any, res: any, next: any) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (e) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

const requireAdmin = (req: any, res: any, next: any) => {
  if (req.user?.role !== 'ADMIN') return res.status(403).json({ error: 'Forbidden' });
  next();
};

// --- Routes ---
app.post('/api/auth/register', async (req, res) => {
  try {
    const data = RegisterSchema.parse(req.body);
    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = await prisma.user.create({
      data: { email: data.email, passwordHash: hashedPassword, displayName: data.displayName }
    });
    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET);
    res.json({ token, user: { id: user.id, email: user.email, displayName: user.displayName, role: user.role, flammesBalance: user.flammesBalance } });
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const data = LoginSchema.parse(req.body);
    const user = await prisma.user.findUnique({ where: { email: data.email } });
    if (!user || !(await bcrypt.compare(data.password, user.passwordHash))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET);
    res.json({ token, user: { id: user.id, email: user.email, displayName: user.displayName, role: user.role, flammesBalance: user.flammesBalance } });
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
});

app.post('/api/keys/claim', authenticate, async (req: any, res: any) => {
  try {
    const data = ClaimKeySchema.parse(req.body);
    const key = await prisma.key.findFirst({
      where: { claimCodeHash: data.claimCode, status: 'UNCLAIMED' }
    });
    if (!key) return res.status(404).json({ error: 'Invalid or already claimed code' });

    await prisma.key.update({
      where: { id: key.id },
      data: { status: 'CLAIMED', ownerUserId: req.user.id, claimedAt: new Date() }
    });
    res.json({ success: true, keyPublicId: key.keyPublicId });
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
});

app.get('/api/keys/me', authenticate, async (req: any, res: any) => {
  const keys = await prisma.key.findMany({ where: { ownerUserId: req.user.id } });
  res.json(keys);
});

app.post('/api/tap', authenticate, async (req: any, res: any) => {
  try {
    const data = TapSchema.parse(req.body);
    const key = await prisma.key.findUnique({ where: { keyPublicId: data.keyPublicId } });
    if (!key || key.ownerUserId !== req.user.id) {
      return res.status(403).json({ error: 'Key not owned by user' });
    }

    const lastTap = await prisma.tap.findFirst({
      where: { keyId: key.id, type: 'DAILY_TAP' },
      orderBy: { createdAt: 'desc' }
    });
    if (lastTap && Date.now() - lastTap.createdAt.getTime() < 60000) {
      return res.status(429).json({ error: 'Tap rate limit exceeded. Try again later.' });
    }

    const points = 10;

    await prisma.$transaction([
      prisma.tap.create({
        data: { keyId: key.id, userId: req.user.id, type: 'DAILY_TAP', pointsAwarded: points }
      }),
      prisma.flammesTransaction.create({
        data: { userId: req.user.id, amount: points, reason: 'Daily Tap' }
      }),
      prisma.user.update({
        where: { id: req.user.id },
        data: { flammesBalance: { increment: points } }
      })
    ]);

    res.json({ success: true, pointsAwarded: points });
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
});

app.get('/api/taps/me', authenticate, async (req: any, res: any) => {
  const taps = await prisma.tap.findMany({ where: { userId: req.user.id }, orderBy: { createdAt: 'desc' }, include: { key: true } });
  res.json(taps);
});

app.get('/api/advantages', authenticate, async (req: any, res: any) => {
  const advantages = await prisma.advantage.findMany({ where: { status: 'ACTIVE' } });
  res.json(advantages);
});

app.post('/api/redemptions', authenticate, async (req: any, res: any) => {
  try {
    const { advantageId } = req.body;
    const advantage = await prisma.advantage.findUnique({ where: { id: advantageId } });
    if (!advantage) return res.status(404).json({ error: 'Advantage not found' });

    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    if (!user || user.flammesBalance < advantage.costFlammes) {
      return res.status(400).json({ error: 'Not enough Flammes' });
    }

    const code = Math.random().toString(36).substring(2, 10).toUpperCase();

    await prisma.$transaction([
      prisma.redemption.create({
        data: { userId: req.user.id, advantageId, code }
      }),
      prisma.flammesTransaction.create({
        data: { userId: req.user.id, amount: -advantage.costFlammes, reason: `Redeemed ${advantage.title}` }
      }),
      prisma.user.update({
        where: { id: req.user.id },
        data: { flammesBalance: { decrement: advantage.costFlammes } }
      })
    ]);

    res.json({ success: true, code });
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
});

app.get('/api/events', authenticate, async (req: any, res: any) => {
  const events = await prisma.event.findMany({ orderBy: { startsAt: 'asc' } });
  res.json(events);
});

app.post('/api/events/:id/checkin', authenticate, requireAdmin, async (req: any, res: any) => {
  try {
    const { keyPublicId } = req.body;
    const eventId = req.params.id;

    const key = await prisma.key.findUnique({ where: { keyPublicId } });
    if (!key || !key.ownerUserId) return res.status(404).json({ error: 'Key not found or unclaimed' });

    const event = await prisma.event.findUnique({ where: { id: eventId } });
    if (!event) return res.status(404).json({ error: 'Event not found' });

    const existingSeal = await prisma.seal.findFirst({ where: { userId: key.ownerUserId, eventId } });
    if (existingSeal) return res.status(400).json({ error: 'Already checked in' });

    await prisma.$transaction([
      prisma.seal.create({
        data: { userId: key.ownerUserId, eventId, label: `Checked in to ${event.title}` }
      }),
      prisma.tap.create({
        data: { keyId: key.id, userId: key.ownerUserId, type: 'EVENT_CHECKIN', pointsAwarded: event.pointsAward }
      }),
      prisma.flammesTransaction.create({
        data: { userId: key.ownerUserId, amount: event.pointsAward, reason: `Event check-in: ${event.title}` }
      }),
      prisma.user.update({
        where: { id: key.ownerUserId },
        data: { flammesBalance: { increment: event.pointsAward } }
      })
    ]);

    res.json({ success: true, pointsAwarded: event.pointsAward });
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
});

app.get('/api/me', authenticate, async (req: any, res: any) => {
  const user = await prisma.user.findUnique({
    where: { id: req.user.id },
    include: { seals: true, redemptions: { include: { advantage: true } } }
  });
  res.json(user);
});

// --- Admin Management Routes ---

app.get('/api/admin/stats', authenticate, requireAdmin, async (req: any, res: any) => {
  const [userCount, keyCount, tapCount] = await Promise.all([
    prisma.user.count(),
    prisma.key.count({ where: { status: 'CLAIMED' } }),
    prisma.tap.count()
  ]);
  res.json({ userCount, keyCount, tapCount });
});

app.get('/api/admin/users', authenticate, requireAdmin, async (req: any, res: any) => {
  const users = await prisma.user.findMany({
    include: { keys: true },
    orderBy: { createdAt: 'desc' }
  });
  res.json(users);
});

app.get('/api/admin/keys', authenticate, requireAdmin, async (req: any, res: any) => {
  const keys = await prisma.key.findMany({
    include: { owner: true }
  });
  res.json(keys);
});

app.post('/api/admin/keys', authenticate, requireAdmin, async (req: any, res: any) => {
  try {
    const { keyPublicId, claimCode } = req.body;
    const key = await prisma.key.create({
      data: { keyPublicId, claimCodeHash: claimCode }
    });
    res.json(key);
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
});

app.post('/api/admin/redemptions/validate', authenticate, requireAdmin, async (req: any, res: any) => {
  try {
    const { code } = req.body;
    const redemption = await prisma.redemption.findUnique({
      where: { code },
      include: { user: true, advantage: true }
    });
    if (!redemption) return res.status(404).json({ error: 'Code invalide' });
    if (redemption.status === 'USED') return res.status(400).json({ error: 'Déjà utilisé' });

    const updated = await prisma.redemption.update({
      where: { id: redemption.id },
      data: { status: 'USED', usedAt: new Date() },
      include: { user: true, advantage: true }
    });
    res.json({ success: true, redemption: updated });
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
});

// Serve Admin App
const adminPath = path.join(__dirname, '../../../apps/admin/dist');
app.use('/admin', express.static(adminPath));
app.get('/admin/*', (req, res) => {
  res.sendFile(path.join(adminPath, 'index.html'));
});

// Serve Mobile App (Web Export)
const mobilePath = path.join(__dirname, '../../../apps/mobile/dist');
app.use('/', express.static(mobilePath));
app.get('/*', (req, res) => {
  res.sendFile(path.join(mobilePath, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`API Server running on http://0.0.0.0:${PORT}`);
});
