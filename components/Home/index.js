import React from 'react';
import { Text, View,ImageBackground } from 'react-native';

import globalStyle from '../../assets/globalStyle.js';
import ItemInicio from './itemInicio.js'

import background from '../../assets/background.png'
import bgFinals from '../../assets/bg_finais.png'
import bgTitles from '../../assets/bg_titulos.png'
import bgArtilheries from '../../assets/bg_artilheiros.png'

export default function TelaInicio(props) {

  const openFinalsWindows = () => {
    props.navigation.navigate('Finais');
  }

  const openTitlesWindows = () => {
    props.navigation.navigate('Titulos');
  }

  const openArtilheriesWindows = () => {

    props.navigation.navigate('Artilheiros');
  }

  return (
    
      <View>
        <ImageBackground blurRadius={5} resizeMode='cover' source={background}>

          <Text style={globalStyle.titulo}> Brasil nas Copas do Mundo </Text>

          <ItemInicio action={openFinalsWindows} image={bgFinals} title="Finais" />
          <ItemInicio action={openTitlesWindows} image={bgTitles} title="Titulos" />
          <ItemInicio action={openArtilheriesWindows}  image={bgArtilheries} title="Artilheiros"/>

         </ImageBackground>
      </View>
      
  );
}