import React from 'react';
import { StyleSheet,Image } from 'react-native';
import { SvgUri } from 'react-native-svg';

const Rectangleitem = () => {
  return (
    <Image
      style={styles.item}
      source={{ uri: 'https://seal-img.nos-jd.163yun.com/obj/w5rCgMKVw6DCmGzCmsK-/60954345830/8731/a600/4d5f/c98cec14d72dda6c16d0d0de4c768852.png' }}/>
  );
};

const styles = StyleSheet.create({ item: { width: 357.5, height: 63, position: 'absolute', top: 0, left: 0 } });

export default Rectangleitem;
