/**
 * &copy; eyTalk 2019, powered by TechGrizzlee.com
 * @Author: Firdous Ahmad
 * Date: 8th-Oct-2019
 * 
 * @format
 * @flow
 */

import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Button,
  AppRegistry,
} from 'react-native';

import Voice from 'react-native-voice';
import Tts from 'react-native-tts';

export default class eyTalk extends React.Component {
  constructor(props) {
      super(props);
      this.state = {
        recognized: '',
        started: '',
        results: [],
      };
      Tts.setDefaultLanguage('en-IE');
      //Tts.setDefaultVoice('com.apple.ttsbundle.Moira-compact');
      Tts.setDefaultVoice('com.apple.ttsbundle.Samantha-compact');

      Tts.addEventListener('tts-start', (event) => this.onTtsStart.bind(this));
      Tts.addEventListener('tts-finish', (event) => this.onTtsFinish.bind(this));
      Tts.addEventListener('tts-cancel', (event) => this.onTtsCancel.bind(this)); 

      Voice.onSpeechStart = this.onSpeechStart.bind(this);
      Voice.onSpeechRecognized = this.onSpeechRecognized.bind(this);
      Voice.onSpeechResults = this.onSpeechResults.bind(this);
  };
  componentWillUnmount() {
      Voice.destroy().then(Voice.removeAllListeners);
  };

  async startVoice(e){
    try {
      await Voice.start('en-US');
    } catch (ex) {
      console.error(ex);
    }
  };
  onSpeechStart(e) {
      this.setState({
        started: '√',
      });
  };
  onSpeechRecognized(e) {
      this.setState({
        recognized: '√',
      });
  };
  onSpeechResults(e) {
      this.setState({
        results: e.value,
      });
  };

  textToSpeech(text){
    Tts.getInitStatus().then(() => {
      Tts.speak(text);
    }, (err) => {
      if (err.code === 'no_engine') {
        Tts.requestInstallEngine();
      }
    })
  };

  onTtsStart(e){
    console.log('onTtsStart');
    Voice.stop();
  };

  onTtsFinish(e){
    console.log('onTtsFinish');
    this.startVoice(e);
  };

  onTtsCancel(e){

  };

  _startSpeaking(e){
    this.state.results.map((result, index) => 
      this.textToSpeech(result)
    )
  };
  
  _clearText(e){
    this.setState({
      results: [],
    });
  };

  async _startRecognition(e) {
    this.setState({
      recognized: '',
      started: '',
      results: [],
    });
    this.startVoice(e)
  };

  render () {
      return (
        <View>
         
          <Button style={styles.buttonPrimary} onPress={this._startRecognition.bind(this)} title="Listen"></Button>

          <Button style={styles.buttonPrimary} onPress={this._startSpeaking.bind(this)} title="Speak"></Button>

          <Button style={styles.buttonPrimary} onPress={this._clearText.bind(this)} title="Clear"></Button>

          <Text style={styles.transcript}>
              Transcript
          </Text>
            {this.state.results.map((result, index) => <Text style={styles.transcript}> {result} {index}</Text>
          )}

          <Text style={styles.footer}>
            &copy; eyTalk 2019, powered by TechGrizzlee.com
          </Text>
        </View>
      );
    }
};

const styles = StyleSheet.create({
  buttonPrimary: {
    margin: '10px'
  },
  transcript: {
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#B0171F',
    marginBottom: 1,
  },
  footer: {
    backgroundColor: '#f3f3f3',
    color: '#333333',
    fontSize: 12,
    fontWeight: '600',
    padding: 4,
    paddingRight: 12,
    top: '300%',
    marginBottom: 0, 
    textAlign: 'center',
  }
});

AppRegistry.registerComponent('eyTalk', () => eyTalk);
