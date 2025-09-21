import { View, StyleSheet, Text } from "react-native"
import { useTheme } from "../theme/theme_provider"
import { useMemo } from 'react'

const BlockItem = (props) => {
    const { theme, toggleTheme } = useTheme()
    const style = useMemo(() => StyleSheet.create({
            container: {
                backgroundColor: theme.colors.cardBackground,
                flexDirection: 'row',
                flex: 1,
                padding: 10,
                margin: 2,
                borderRadius: 10
            },
            block: {
                flex: 0.3
            }
        }),
    [theme]
)
    return (
        <View style = {style.container}>
            <Block 
                title = {props.blockId} 
                subtitle = {props.blockTime}
                style = {style.block}
            />
            <BlockMiner 
                style = {style.block}
                miner = {props.miner} 
                txns = {props.txns}
                time = {props.time}
            />
            <BlockReward 
                style = {style.block}
                reward = {props.reward}
            />
        </View>
    )
}

const Block = (props) => {
    const { theme, toggleTheme } = useTheme()
    const style = useMemo(() => 
        StyleSheet.create({
            container: {
                flexDirection: 'column',
                alignItems: 'center'
            },
            idStyle: {
                color: theme.colors.textSecondary,
                fontSize: theme.typography.small
            },
            timeStyle: {
                color: theme.colors.textPrimary,
                fontSize: theme.typography.small
            }
        }),
        [theme]
    )

    return (
        <View style = { [style.container, props.style] }>
            <Text style = {style.idStyle}>
                {props.title}
            </Text>
            <Text style = {style.timeStyle}>
                {props.subtitle}
            </Text>
        </View>
    )
}

const BlockMiner = (props) => {
    const { theme, toggleTheme } = useTheme()
    const style = useMemo(() => 
        StyleSheet.create({
            container: {
                flexDirection: 'column',
                alignItems: 'center'
            },
            idStyle: {
                color: theme.colors.textPrimary,
                fontSize: theme.typography.small
            },
            timeStyle: {
                color: theme.colors.textPrimary,
                fontSize: theme.typography.small
            }
        }),
        [theme]
    )

    return (
        <View style = { [style.container , props.style] }>
            <Text style = {style.idStyle}>
                {`Miner ${props.miner}`}
            </Text>
            <Text style = {style.timeStyle}>
                {`${props.txns} in ${props.time}`}
            </Text>
        </View>
    )
}

const BlockReward = (props) => {
    const { theme, toggleTheme } = useTheme()
    const style = useMemo(() => 
        StyleSheet.create({
            container: {
                flexDirection: 'column'
            },
            idStyle: {
                color: theme.colors.textPrimary,
                fontSize: theme.typography.small
            },
            timeStyle: {
                color: theme.colors.textPrimary,
                fontSize: theme.typography.small
            }
        }),
        [theme]
    )

    return (
        <View style = { [style.container , props.style] }>
            <Text style = {style.idStyle}>
                Block Reward:
            </Text>
            <Text style = {style.timeStyle}>
                {`${props.reward} Eth`}
            </Text>
        </View>
    )
}

export default BlockItem

