
import { FontAwesome6 } from '@react-native-vector-icons/fontawesome6';
import React from 'react';
import { Text, View } from 'react-native';

export default function Section2() {
    return (
        <View style={{
            flex: 1,
            marginTop: -25,
            marginHorizontal: 20,
            padding: 10,
            backgroundColor: 'white',
            borderRadius: 10,
            elevation: 5
        }}>
            <Text style={{
                textAlign: 'center',
                fontSize: 16,
                fontWeight: 'bold'
            }}>
                Hilton San Francisco
            </Text>

            <View style={{
                flexDirection: 'row',
                justifyContent: 'center'
            }}>
                {[1, 2, 3, 4, 5].map((item) => (
                    <FontAwesome6
                        key={item}
                        name="star"
                        size={15}
                        color="orange"
                        iconStyle="solid"
                    />
                ))}
            </View>

            <Text style={{
                textAlign: 'center',
                fontSize: 11,
                marginTop: 5
            }}>
                Facilities provided may range from a modest quality mattress in a small room to large suites
            </Text>
        </View>
    );
}
