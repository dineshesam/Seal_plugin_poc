import { StyleSheet, View, Text } from 'react-native';
import { SvgUri } from 'react-native-svg';
import { useTheme } from '@react-navigation/native';

const Pill = (props) => {
  const { style, labelText,Icon } = props;
  // const { colors } = useTheme();
  return (
    <View style={[style, styles.pill_1]}>
      <View style={styles.icon_label}>
        <View style={styles.icon_favorite}>{<Icon />}</View>
        <Text
          style={[
            styles.text_6,
            {
              color: 'rgba(0, 0, 0, 0.89)',
            },
          ]}
          numberOfLines={1}>
          {labelText}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  pill_1: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    paddingTop: 4,
    paddingRight: 9,
    paddingBottom: 4,
    paddingLeft: 9,
    gap: 10,
    flexShrink: 0,
    overflow: 'hidden',
    borderRadius: 6,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: 'black',
  },
  icon_label: { display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 4, flexShrink: 0, position: 'relative' },
  icon_favorite: { width: 18, height: 18, position: 'relative', flexShrink: 0, marginTop: 0, marginRight: 0, marginBottom: 0, marginLeft: 0 },
  text_6: { flexShrink: 0, fontSize: 14, fontFamily: 'Inter', fontWeight: '500', lineHeight: 22, color: 'rgba(0, 0, 0, 0.89)', overflow: 'hidden' },
});

export default Pill;
