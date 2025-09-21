import { View, StyleSheet } from "react-native";
import { Searchbar } from "react-native-paper";
import EtherPriceView from '../../components/ether_price'
import { useEffect, useMemo } from "react";
import { createSelector } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from "react-redux";
import { getBlocksAction } from "../../redux/ether_action";
import { useTheme } from "../../theme/theme_provider";
import EtherFinance from "../../components/ether_finance";
import PagerView from "react-native-pager-view";
import { FlatList } from "react-native";
import BlockItem from "../../components/block_item";

export default function Home() {
    const { theme, toggleTheme } = useTheme()
    const style = useMemo(() => StyleSheet.create( 
            {
                container: {
                    flexDirection: 'column',
                },
                pager: {
                    height: 150
                },
                etherPriceView: {
                    margin: theme.spacing.md,
                    padding: theme.spacing.sm,
                }
            }
        ),
        [theme]
    )
    
    const dispatch = useDispatch();
    const selectBlockData = createSelector(
        (state) => state.blocks.ethbtc,
        (state) => state.blocks.ethusd,
        (state) => state.blocks.ethusd_time,
        (state) => state.blocks.ethSupply,
        (ethbtc, ethusd, lastUpdated, ethSupply) => ({
            ethbtc,
            ethusd,
            lastUpdated,
            ethSupply,
        })
    );

    const { ethbtc, ethusd, lastUpdated, ethSupply } = useSelector(selectBlockData);
    useSelector((state) => console.log(state.blocks))
    useEffect(
        () => {
            dispatch(getBlocksAction())
        }, 
        [dispatch]
    )
    return (
        <View style = {style.container} >
            <PagerView 
                style = {style.pager}
                
                initialPage={0}>
                <EtherPriceView
                    style = {style.etherPriceView}
                    ethusd = {ethusd}
                    ethbtc = {ethbtc}
                    lastUpdated = {lastUpdated}
                    ethSupply = {ethSupply}
                />
                <EtherFinance/>
            </PagerView>
            <Searchbar 
                style = {style.etherPriceView}
                placeholder= "Search Address"
                onChangeText={() => {}}
            />
            <FlatList
                data={[
                    {
                        blockId: '6557676',
                        blockTime: 'blockTime'
                    },
                    {
                        blockId: '65576',
                        blockTime: 'blockTime'
                    }
                ]}
                keyExtractor={(item) => item.blockId} 
                renderItem={({ item }) => <BlockItem blockId = {item.blockId} blockTime = {item.blockTime}/>}
            />
        </View>
    )
}