import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, Pressable, StyleSheet } from 'react-native';
import { members } from '../data/members';

export default function ResultScreen({navigation, route}: any) {
    const { selectedMemberID, imposterIndex, wordSet } = route.params;

    let wordDisplayed;
    let selectedStyle;
    if (selectedMemberID === imposterIndex+1){
        wordDisplayed = 'Correct';
        selectedStyle = styles.correct;
    } else {
        wordDisplayed = 'Incorrect'
        selectedStyle = styles.incorrect;
    }

    let imposter = members[imposterIndex].name;
    let oddWordOut = wordSet.words[imposterIndex];

    return (
        <SafeAreaView style={styles.container}>
            <Text style={selectedStyle} >{wordDisplayed}</Text>
            <Text style={styles.realImposter} >{imposter}</Text>
            <Text style={styles.oddWord} > {oddWordOut} </Text>
            <Pressable onPress={() => navigation.navigate('Game')} style={styles.playAgain}>
                <Text>Play Again</Text>
            </Pressable>
            <Pressable onPress={() => navigation.navigate('Start')} style={styles.goHome}>
                <Text>Go Home</Text>
            </Pressable>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1c1c1e',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 28,
        gap: 16,
    },
    correct: {
        fontSize: 48,
        fontWeight: '900',
        color: '#4caf50',
        letterSpacing: -1,
    },
    incorrect: {
        fontSize: 48,
        fontWeight: '900',
        color: '#e63946',
        letterSpacing: -1,
    },
    playAgain: {
        width: '100%',
        alignItems: 'center',
        paddingVertical: 16,
        backgroundColor: '#e63946',
        borderRadius: 6,
        shadowColor: '#e63946',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 12,
        elevation: 8,
    },
    goHome: {
        width: '100%',
        alignItems: 'center',
        paddingVertical: 16,
        backgroundColor: '#2c2c2e',
        borderRadius: 6,
        borderWidth: 2,
        borderColor: '#3a3a3c',
    },
    realImposter: {
        fontSize: 22,
        fontWeight: '800',
        color: '#ffffff',
    },
    oddWord: {
        fontSize: 16,
        fontWeight: '600',
        color: '#8a8a8e',
        letterSpacing: 1,
    },
})