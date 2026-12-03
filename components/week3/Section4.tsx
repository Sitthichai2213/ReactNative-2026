
import React from 'react';
import { Text, View } from 'react-native';

export default function Section4() {
    return (
        <View style={{
            padding: 10,
            marginHorizontal: 15,
            borderTopWidth: 1,
            borderBottomWidth: 1,
            borderColor: '#dddddd'
        }}>
            <Text style={{
                fontSize: 14,
                fontWeight: 'bold'
            }}>
                Hotel Description
            </Text>

            <Text style={{
                fontSize: 12,
                marginTop: 5
            }}>
                218 Austen Mountain, consectetur adipiscing, sed eiusmod tempor incididunt ut labore et dolore
            </Text>
        </View>
    );
}
