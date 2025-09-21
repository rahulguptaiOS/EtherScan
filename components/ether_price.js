import { View, StyleSheet, Text, Image } from "react-native";
import { useTheme } from "../theme/theme_provider";

export default function EtherPriceView(props) {
 const { theme, toggleTheme } = useTheme()
 const priceViewStyle = StyleSheet.create(
    {
        container: {
            backgroundColor: theme.colors.cardBackground,
            flexDirection: 'row',
            margin: theme.spacing.sm
        },
        logo: {
            height: 100,
            width: 100,
            alignSelf: 'center',
            flex: 0.15
        }
    }
 )

 return (
    <View style = {priceViewStyle.container}>
        <Image 
            style = {priceViewStyle.logo}
            source={require('../assets/etherium.png')}
        />
        <EtherInfo etherPrice = {props.ethusd} etherToBTCPrice = {props.ethbtc} lastUpdate = {props.lastUpdated}/>
        <EtherSupply ethSupply = {props.ethSupply}/>
    </View>
 )
}

function EtherInfo(props) {
    const { theme, toggleTheme } = useTheme()
    const priceViewStyle = StyleSheet.create(
        {
             etherPrice: {
                flexDirection: 'column',
                paddingTop: theme.spacing.sm,
                paddingBottom: theme.spacing.sm,
                flex: 0.38
            },
            etherInfo: {
                color: theme.colors.background,
                fontSize: theme.typography.h2
            },
            textStyle: {
                color: theme.colors.textSecondary,
                fontSize: 14,
                paddingTop: 5,
                paddingBottom: 5
            }
        }
    )
    return (
        <View style = {priceViewStyle.etherPrice}>
            <Text style = {priceViewStyle.etherInfo}> Ether Price </Text>
            <Text style = {priceViewStyle.textStyle}> {`${props.etherPrice}`} </Text>
            <Text style = {priceViewStyle.textStyle}> {`${props.etherToBTCPrice}`} </Text>
            <Text style = {priceViewStyle.textStyle}> {`Update: ${props.lastUpdate}`} </Text>
        </View>
    )
}

function EtherSupply(props) {
    const { theme, toggleTheme } = useTheme()
    const priceViewStyle = StyleSheet.create(
        {
             etherPrice: {
                flexDirection: 'column',
                paddingTop: theme.spacing.sm,
                paddingBottom: theme.spacing.sm,
                flex: 0.38
            },
            etherInfo: {
                color: theme.colors.background,
                fontSize: theme.typography.h2
            },
            textStyle: {
                color: theme.colors.textSecondary,
                fontSize: 14,
                paddingTop: 5,
                paddingBottom: 5
            }
        }
    )
    return (
        <View style = {priceViewStyle.etherPrice}>
            <Text style = {priceViewStyle.etherInfo}> Total Either Supply </Text>
            <Text style = {priceViewStyle.textStyle}> {props.ethSupply} </Text>
            <Text style = {priceViewStyle.textStyle}> Updated supply data </Text>
        </View>
    )
}