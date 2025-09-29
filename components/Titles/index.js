import React from 'react'
import {View, Text, ScrollView, ImageBackground} from 'react-native'

import globalStyle from '../../assets/globalStyle.js'

import ItemTitle from './itemTitles.js'

import bg from '../../assets/background.png';

import campeao from '../../assets/1.png';
import bi from '../../assets/2.png';
import tri from '../../assets/3.png';
import tetra from '../../assets/4.png';
import penta from '../../assets/5.png';

import solna from '../../assets/cidades/solna.png';
import santiago from '../../assets/cidades/santiago.png';
import cidademexico from '../../assets/cidades/cidademexico.png';
import pasadena from '../../assets/cidades/pasadena.png';
import yokohama from '../../assets/cidades/yokohama.png';

export default function Titles(){

    return(
        <ScrollView>
        <ImageBackground resizeMode="cover" blurRadius={10} style={globalStyle.imagemFundo} source={bg}>
            <Text style={globalStyle.titulo}>Títulos</Text>
            <ItemTitle fundo={solna} pais="Suécia" imagemTitulo={campeao} ano="1958" />
            <ItemTitle fundo={santiago} pais="Chile" imagemTitulo={bi} ano="1962" />
            <ItemTitle fundo={cidademexico} pais="México" imagemTitulo={tri} ano="1970" />
            <ItemTitle fundo={pasadena} pais="EUA" imagemTitulo={tetra} ano="1994" />
            <ItemTitle fundo={yokohama} pais="Japão" imagemTitulo={penta} ano="2002" />
        </ImageBackground>
    </ScrollView>
    )
}