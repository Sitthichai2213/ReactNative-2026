
import React from 'react';
import { Text, View } from 'react-native';

export default function Section3() {
    return (
        <View style={{ padding: 15 }}>
            <View style={{
                flexDirection: 'row',
                alignItems: 'center'
            }}>
                <View style={{
                    width: 45,
                    height: 45,
                    borderRadius: 45 / 2,
                    backgroundColor: '#e76f51',
                    justifyContent: 'center',
                    alignItems: 'center'
                }}>
                    <Text style={{ color: 'white', fontSize: 16 }}>
                        9.5
                    </Text>
                </View>

                <View style={{ marginLeft: 10 }}>
                    <Text style={{
                        color: '#e76f51',
                        fontSize: 16
                    }}>
                        Excellent
                    </Text>

                    <Text style={{ fontSize: 11 }}>
                        See 801 reviews
                    </Text>
                </View>
            </View>
        </View>
    );
}
