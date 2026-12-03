
import React from 'react';
import { View } from 'react-native';
import MyIcon from './MyIcon';

export default function Section5() {
    return (
        <View style={{
            flexDirection: 'row',
            padding: 15
        }}>
            <MyIcon title="wifi" name="wifi" size={20} color="#5796a0" />
            <MyIcon title="coffee" name="mug-saucer" size={20} color="#5796a0" />
            <MyIcon title="bath" name="bath" size={20} color="#5796a0" />
            <MyIcon title="car" name="car" size={20} color="#5796a0" />
            <MyIcon title="paw" name="paw" size={20} color="#5796a0" />
        </View>
    );
}
