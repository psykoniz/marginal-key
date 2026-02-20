import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import PillButton from '../components/PillButton';
import { useAuthStore } from '../store';
import { ChevronLeft } from 'lucide-react-native';
import { Theme } from '../theme';

export default function Balance({ navigation }: any) {
    const user = useAuthStore(s => s.user);

    return (
        <ScreenContainer style={styles.container}>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                <ChevronLeft color="#FFF" size={24} />
            </TouchableOpacity>

            <View style={styles.content}>
                <View style={styles.flameContainer}>
                    <View style={styles.flamePlaceholder}>
                        {/* Replace with actual flame icon/image */}
                        <Text style={{ fontSize: 60 }}>🔥</Text>
                    </View>
                </View>

                <View style={styles.balanceInfo}>
                    <Text style={styles.balanceValue}>{user?.flammesBalance || 0}</Text>
                    <Text style={styles.balanceLabel}>FLAMMES</Text>
                </View>

                <View style={styles.actions}>
                    <PillButton
                        title="OBTENIR"
                        onPress={() => { }}
                    />
                    <PillButton
                        title="UTILISER"
                        onPress={() => { }}
                    />
                </View>
            </View>
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: Theme.spacing.lg,
    },
    backButton: {
        marginTop: 20,
        marginBottom: Theme.spacing.md,
    },
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    flameContainer: {
        marginBottom: Theme.spacing.md,
    },
    flamePlaceholder: {
        width: 100,
        height: 100,
        justifyContent: 'center',
        alignItems: 'center',
    },
    balanceInfo: {
        alignItems: 'center',
        marginBottom: Theme.spacing.xxl,
    },
    balanceValue: {
        color: Theme.colors.text,
        fontSize: 64,
        fontWeight: 'bold',
    },
    balanceLabel: {
        color: Theme.colors.text,
        fontSize: 18,
        opacity: 0.8,
        letterSpacing: 2,
    },
    actions: {
        width: '100%',
        gap: Theme.spacing.md,
        marginTop: Theme.spacing.xl,
    },
});
