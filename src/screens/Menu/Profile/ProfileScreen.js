import React, { useState } from 'react';
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    ScrollView,
    StatusBar, // 1. Import StatusBar từ react-native
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, Feather } from '@expo/vector-icons';
import styles from './ProfileStyles';

import AboutTab from '../tabs/AboutTab';
import EventTab from '../tabs/EventTab';
import ReviewTab from '../tabs/ReviewTab';

const ProfileScreen = ({ navigation, route, isMyProfile: initialIsMyProfile = true }) => {
    const [isMyProfile, setIsMyProfile] = useState(initialIsMyProfile);
    const [activeTab, setActiveTab] = useState('ABOUT');
    const [isFollowing, setIsFollowing] = useState(false);

    const user = {
        name: isMyProfile ? 'Ashfak Sayem' : 'David Silbia',
        avatar: require('../../../../assets/images/home/menu/myprofile/avatarprofile.png'),
        following: 350,
        followers: 346,
    };

    const renderTabContent = () => {
        switch (activeTab) {
            case 'ABOUT':
                return <AboutTab isMyProfile={isMyProfile} />;
            case 'EVENT':
                return <EventTab navigation={navigation} />;
            case 'REVIEWS':
                return <ReviewTab />;
            default:
                return <AboutTab isMyProfile={isMyProfile} />;
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            {/* 2. StatusBar trong suốt đè lên nền trắng, biểu tượng màu tối */}
            <StatusBar
                translucent
                backgroundColor="transparent"
                barStyle="dark-content"
            />

            <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
                {/* ---------- Header Top ---------- */}
                <View style={styles.headerTop}>
                    {/* Gom nhóm Nút Back + Tiêu đề sát nhau */}
                    <View style={styles.headerLeft}>
                        <TouchableOpacity
                            onPress={() => {
                                if (!isMyProfile) {
                                    setIsMyProfile(true);
                                } else {
                                    navigation?.goBack?.();
                                }
                            }}
                            style={styles.backBtn}
                        >
                            <Ionicons name="arrow-back" size={24} color="#120D26" />
                        </TouchableOpacity>

                        <Text style={styles.headerTitle}>
                            {isMyProfile ? 'Profile' : ''}
                        </Text>
                    </View>

                    {/* Nút bấm bên phải (Ellipsis) */}
                    {!isMyProfile ? (
                        <TouchableOpacity style={styles.moreBtn}>
                            <Ionicons name="ellipsis-vertical" size={22} color="#120D26" />
                        </TouchableOpacity>
                    ) : (
                        <View style={{ width: 24 }} />
                    )}
                </View>

                {/* ---------- User Info Header ---------- */}
                <View style={styles.profileHeader}>
                    <Image
                        source={typeof user.avatar === 'string' ? { uri: user.avatar } : user.avatar}
                        style={styles.avatar}
                    />
                    <Text style={styles.userName}>{user.name}</Text>

                    <View style={styles.statsRow}>
                        <View style={styles.statBox}>
                            <Text style={styles.statNumber}>{user.following}</Text>
                            <Text style={styles.statLabel}>Following</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statBox}>
                            <Text style={styles.statNumber}>{user.followers}</Text>
                            <Text style={styles.statLabel}>Followers</Text>
                        </View>
                    </View>

                    {isMyProfile ? (
                        <TouchableOpacity
                            style={styles.editProfileBtn}
                            activeOpacity={0.8}
                            onPress={() => setIsMyProfile(false)}
                        >
                            <Feather name="edit" size={18} color="#5669FF" />
                            <Text style={styles.editProfileBtnText}>Edit Profile</Text>
                        </TouchableOpacity>
                    ) : (
                        <View style={styles.organizerActionsRow}>
                            <TouchableOpacity
                                style={[styles.followBtn, isFollowing && styles.followingBtn]}
                                activeOpacity={0.8}
                                onPress={() => setIsFollowing(!isFollowing)}
                            >
                                <Ionicons
                                    name={isFollowing ? '' : 'person-add-outline'}
                                    size={18}
                                    color="#FFFFFF"
                                />
                                <Text style={styles.followBtnText}>
                                    {isFollowing ? 'Following' : 'Follow'}
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.messageBtn}
                                activeOpacity={0.8}
                                onPress={() => navigation?.navigate?.('Message')}
                            >
                                <Ionicons name="chatbubble-outline" size={18} color="#5669FF" />
                                <Text style={styles.messageBtnText}>Massages</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>

                {/* ---------- Phần nội dung linh hoạt ---------- */}
                {isMyProfile ? (
                    <View style={styles.tabContentContainer}>
                        <AboutTab isMyProfile={true} />
                    </View>
                ) : (
                    <>
                        <View style={styles.tabBar}>
                            {['ABOUT', 'EVENT', 'REVIEWS'].map((tab) => {
                                const isActive = activeTab === tab;
                                return (
                                    <TouchableOpacity
                                        key={tab}
                                        style={[styles.tabItem, isActive && styles.activeTabItem]}
                                        onPress={() => setActiveTab(tab)}
                                        activeOpacity={0.7}
                                    >
                                        <Text style={[styles.tabLabel, isActive && styles.activeTabLabel]}>
                                            {tab}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>

                        <View style={styles.tabContentContainer}>
                            {renderTabContent()}
                        </View>
                    </>
                )}
            </ScrollView>
        </SafeAreaView>
    );
};

export default ProfileScreen;