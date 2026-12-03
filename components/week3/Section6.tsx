
import React from 'react';
import { Image, Text, View } from 'react-native';

export default function Section6() {
    return (
        <View style={{
            flexDirection: 'column',
            paddingHorizontal: 15,
            paddingBottom: 10
        }}>
            <Text style={{
                fontSize: 14,
                fontWeight: 'bold'
            }}>
                Location
            </Text>

            <Text style={{
                fontSize: 12,
                marginTop: 5,
                marginBottom: 8
            }}>
                218 Austen Mountain, consectetur adipiscing, sed do eiusmod tempor incididunt ut labore et...
            </Text>

            <View>
                <Image
                    style={{
                        width: '100%',
                        height: 120,
                        resizeMode: 'cover'
                    }}
                    source={{
                        uri: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1000'
                    }}
                />
            </View>
        </View>
    );
}
