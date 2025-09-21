import { View, StyleSheet, FlatList, Text, Image, TouchableOpacity } from "react-native";
import { useMemo } from "react";
import { useTheme } from "../theme/theme_provider";

export default function EtherFinance(){
    const { theme, toggleTheme } = useTheme()
    const style = useMemo( () => StyleSheet.create(
            {
                container: {
                    backgroundColor: theme.colors.cardBackground,
                    flexDirection: 'row',
                    height: 137,
                    margin: theme.spacing.sm
                },
                separator: {
                    backgroundColor: theme.colors.background,
                    width: 1
                },
                rightPanel: {
                    flex: 0.60
                },
                button: {
                    backgroundColor: theme.colors.textSecondary,
                    margin: theme.spacing.sm,
                },
                buttonText: {
                    padding: theme.spacing.md,
                    color: theme.colors.textPrimary
                },
                grid: {
                    flexGrow: 1,
                    justifyContent: 'center',
                }
            }
        ), [theme]
    )

    const buttons = [
        { id: '1', label: 'ERC20' },
        { id: '2', label: 'ERC21' },
        { id: '3', label: 'ERC1155' },
        { id: '4', label: 'CONTRACT' },
    ];


    return (
        <View style = {style.container}>
            <EtherFinanceLogo/>
            <View style = {style.separator}/>
            <View style={style.rightPanel}>
                <FlatList
                    data={buttons}
                    keyExtractor={(item) => item.id}
                    numColumns={2} 
                    renderItem={
                        ({ item }) => (
                            <TouchableOpacity style={style.button}>
                                <Text style={style.buttonText}>{item.label}</Text>
                            </TouchableOpacity>
                        )
                    }
                    contentContainerStyle={style.grid}
                />
            </View>

        </View>
    )
}

function EtherFinanceLogo(){
    const { theme, toggleTheme } = useTheme()  || {};
    const style = useMemo(() =>
            StyleSheet.create(
                    {
                    container: {
                        flexDirection: 'column',
                        margin: theme.spacing.xs,
                        flex: 0.45
                    },
                    logo: {
                        height: 100,
                        flex: 0.37
                    },
                    logoContainer: {
                        flexDirection: 'row'
                    },
                    titleStyle: {
                        fontSize: theme.typography.h1,
                        color: theme.colors.background,
                        padding: theme.spacing.xs,
                        paddingTop: theme.spacing.lg,
                        textAlign: 'center',
                        flex: 0.6
                    },
                    subtitle: {
                        padding: theme.spacing.xs,
                        color: theme.colors.background,
                        fontSize: theme.typography.small,
                        textAlign: "center"
                    }
                }
            ),
            [theme]
    )

    return (
        <View style = {style.container}>
            <View style = {style.logoContainer}>
                <Image 
                    style = {style.logo}
                    source = {require('../assets/etherium.png')} 
                />
                <Text style = {style.titleStyle}>
                    ETHER FINANCE
                </Text>
            </View>
            <Text style = {style.subtitle} >
                ETHER FINANCIAL TRACKER
            </Text>
        </View>
    )
}