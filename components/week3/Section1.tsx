
import React from 'react';
import { Image, View } from 'react-native';

export default function Section1() {
    return (
        <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row' }}>
                <Image
                    style={{
                        flex: 1,
                        resizeMode: 'cover',
                        aspectRatio: 5 / 2
                    }}
                    source={{
                        uri: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1000'
                    }}
                />
            </View>
        </View>
    );
}
