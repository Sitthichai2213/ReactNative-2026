
import React from 'react';
import { Image, Text, View } from 'react-native';

export default function Section7() {
    return (
        <View style={{
            padding: 10,
            marginHorizontal: 10,
            borderTopWidth: 1,
            borderBottomWidth: 1,
            borderColor: '#dddddd'
        }}>
            <View>
                <Text style={{
                    fontSize: 14,
                    fontWeight: 'bold'
                }}>
                    Room Type
                </Text>
            </View>

            <View style={{
                flexDirection: 'row',
                marginTop: 5
            }}>
                <View>
                    <Image
                        style={{
                            width: 80,
                            height: 80,
                            borderRadius: 8,
                            resizeMode: 'cover'
                        }}
                        source={{
                            uri: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=400'
                        }}
                    />
                </View>

                <View style={{
                    flex: 1,
                    paddingLeft: 10
                }}>
                    <Text style={{
                        fontSize: 14,
                        fontWeight: 'bold'
                    }}>
                        Standard Twin Room
                    </Text>

                    <Text style={{
                        color: '#e76f51',
                        fontSize: 16,
                        marginTop: 10
                    }}>
                        $399.99
                    </Text>

                    <Text style={{
                        color: '#5796a0',
                        fontSize: 11
                    }}>
                        Hurry Up! This is your last room!
                    </Text>
                </View>
            </View>
        </View>
    );
}
