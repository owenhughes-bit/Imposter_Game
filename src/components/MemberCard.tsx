import React from 'react';
import { Pressable, Image, StyleSheet, Text } from 'react-native';

export default function MemberCard(props: any) {
    let cardStyle;
    if (props.isSelected) {
        cardStyle = styles.selected;
    } else {
        cardStyle = styles.unselected;
    }
    return (
        <Pressable
            onPress={props.onPress}
            style={cardStyle}
        >
            <Image source={props.image} style={styles.image}/>
            <Text style={styles.name}>{props.name}</Text>
            <Text style={styles.word}>{props.word}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    selected: {
        flex: 1,
        margin: 5,
        alignItems: 'center',
        backgroundColor: '#2c1518',
        borderRadius: 10,
        paddingVertical: 10,
        paddingHorizontal: 4,
        borderWidth: 2,
        borderColor: '#e63946',
        shadowColor: '#e63946',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.9,
        shadowRadius: 12,
        elevation: 10,
    },
    unselected: {
        flex: 1,
        margin: 5,
        alignItems: 'center',
        backgroundColor: '#2c2c2e',
        borderRadius: 10,
        paddingVertical: 10,
        paddingHorizontal: 4,
        borderWidth: 2,
        borderColor: '#3a3a3c',
    },
    image: {
        width: 80,
        height: 80,
        borderRadius: 40,
        marginBottom: 6,
    },
    name: {
        color: '#ffffff',
        fontSize: 11,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: 4,
    },
    word: {
        color: '#8cecb9',
        fontSize: 10,
        fontWeight: '600',
        textAlign: 'center',
    },
})