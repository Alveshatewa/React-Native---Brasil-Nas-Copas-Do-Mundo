import React from 'react'
import {ImageBackground, View, Text} from 'react-native'

import itemStyle from './style.js'

export default function ItemInicio (props) {

    return(
        
        <View style={itemStyle.itemMenu} onTouchEnd={props.action}>

            <ImageBackground  borderRadius={20} style={itemStyle.imagemFundoMenu} source={props.image}>
            
                <View style={itemStyle.fundoEscuro}>
                    <Text style={itemStyle.textoMenu}> {props.title} </Text>
                </View>

            </ImageBackground>
        </View>
    )
}