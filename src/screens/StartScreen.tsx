import React from 'react';
import { StyleSheet, Text, Pressable } from 'react-native';
import  { SafeAreaView } from 'react-native-safe-area-context';

export default function StartScreen({ navigation } :any) {
    /* no Logic needed its just a basic return function */
    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.header}>Imposter</Text>
            <Pressable 
                style={styles.button}
                onPress={() => navigation.navigate('Game')}
            >
                <Text>Start</Text>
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
    },
    header: {
        fontSize: 72,
        fontWeight: '900',
        textAlign: 'center',
        marginVertical: 24,
        color: '#ffffff',
        letterSpacing: -3,
    },
    button: {
        alignItems: 'center',
        paddingBottom: 20,
        paddingTop: 20,
        paddingHorizontal: 56,
        backgroundColor: '#e63946',
        borderRadius: 6,
        shadowColor: '#e63946',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 12,
        elevation: 8,
    },
});