import React, {useState, useEffect} from "react";
import { StyleSheet, FlatList, Text, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { members } from '../data/members';
import { wordSets } from '../data/wordSets';
import MemberCard from '../components/MemberCard';

export default function GameScreen({ navigation }: any) {
    const [selectedMemberID, setSelectedMemberID] = useState(null);
    const [wordSet,  setWordSet] = useState<any>(null);
    const [imposterIndex, setImposterIndex] = useState<any>(null);

    useEffect(() => {
        const wordIndex = Math.floor(Math.random() * wordSets.length);
        const randomWordSet = wordSets[wordIndex];
        setWordSet(randomWordSet);
        setSelectedMemberID(null);
        setImposterIndex(randomWordSet.imposterIndex)
    }, []);

    const finishGame = () => {
        if (selectedMemberID === null) {
            return;
        }
        navigation.navigate('Result', {
            selectedMemberID,
            imposterIndex,
            wordSet,
        });
    }

    const renderId = ({ item }: any) => {
        return (
            <MemberCard
                image={ item.image }
                name={ item.name }
                word={ wordSet?.words[item.id - 1]}
                isSelected={ selectedMemberID === item.id }
                onPress={() => setSelectedMemberID( item.id )}
            />
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <FlatList style={styles.flatList}
                data={ members }
                renderItem={ renderId }
                numColumns={3}
                keyExtractor={(item) => item.id.toString()}
            />
            <Pressable onPress={finishGame} style={styles.button}>
                <Text style={styles.text}>Finish Game</Text>
            </Pressable>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1c1c1e',
    },
    flatList: {
        flex: 1,
    },
    button: {
        margin: 16,
        paddingVertical: 16,
        alignItems: 'center',
        backgroundColor: '#e63946',
        borderRadius: 6,
        shadowColor: '#e63946',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 12,
        elevation: 8,
    },
    text: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: '900',
        letterSpacing: 2,
    },
});