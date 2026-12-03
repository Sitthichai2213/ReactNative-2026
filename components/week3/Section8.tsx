
import React from 'react';
import { Alert, Button, Text, View } from 'react-native';

export default function Section8() {
    return (
        <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: 10,
            borderTopWidth: 1,
            borderBottomWidth: 1,
            borderColor: '#dddddd'
        }}>
            <View style={{
                flexDirection: 'column'
            }}>
                <Text style={{ fontSize: 12 }}>
                    Price
                </Text>

                <Text style={{
                    fontSize: 18,
                    color: '#e76f51',
                    fontWeight: 'bold'
                }}>
                    $399.99
                </Text>

                <Text style={{ fontSize: 11 }}>
                    AVG/Night
                </Text>
            </View>

            <View>
                <Button
                    title="Book Now"
                    color="#e76f51"
                    onPress={() => Alert.alert('Book Now')}
                />
            </View>
        </View>
    );
}
