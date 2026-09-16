import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },

    // ---------- Header Top ----------
    headerTop: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between', // Giúp căn 2 đầu (trái: nhóm Title, phải: nút More)
        paddingHorizontal: 20,
        paddingTop: 12,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center', // Căn giữa theo chiều dọc
    },
    backBtn: {
        marginRight: 8, // Giảm bớt số này (ví dụ: 8 hoặc 12) để chữ và mũi tên gần nhau hơn
        paddingVertical: 4,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '500',
        color: '#120D26',
    },
    moreBtn: {
        padding: 4,
    },

    // ---------- Profile Header ----------
    profileHeader: {
        alignItems: 'center',
        paddingTop: 10,
        paddingBottom: 20,
        paddingHorizontal: 20,
    },
    avatar: {
        width: 96,
        height: 96,
        borderRadius: 48,
        marginBottom: 16,
    },
    userName: {
        fontSize: 24,
        fontWeight: '500',
        color: '#120D26',
        marginBottom: 14,
    },
    statsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
    },
    statBox: {
        alignItems: 'center',
        paddingHorizontal: 24,
    },
    statNumber: {
        fontSize: 16,
        fontWeight: '600',
        color: '#120D26',
    },
    statLabel: {
        fontSize: 14,
        color: '#747688',
        marginTop: 4,
    },
    statDivider: {
        width: 1,
        height: 32,
        backgroundColor: '#E4DFDF',
    },

    // ---------- Edit Profile Button ----------
    editProfileBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1.5,
        borderColor: '#5669FF',
        borderRadius: 10,
        height: 50,
        paddingHorizontal: 28,
    },
    editProfileBtnText: {
        color: '#5669FF',
        fontSize: 16,
        fontWeight: '400',
        marginLeft: 10,
    },

    // ---------- Organizer Buttons Row ----------
    organizerActionsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        paddingHorizontal: 10,
    },
    followBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#5669FF',
        borderRadius: 10,
        height: 50,
        marginRight: 8,
    },
    followingBtn: {
        backgroundColor: '#3F38DD',
    },
    followBtnText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '400',
        marginLeft: 8,
    },
    messageBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1.5,
        borderColor: '#5669FF',
        borderRadius: 10,
        height: 50,
        marginLeft: 8,
    },
    messageBtnText: {
        color: '#5669FF',
        fontSize: 16,
        fontWeight: '400',
        marginLeft: 8,
    },

    // ---------- Tab Bar Navigation ----------
    tabBar: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F5',
        marginTop: 10,
    },
    tabItem: {
        paddingVertical: 12,
        alignItems: 'center',
        flex: 1,
    },
    activeTabItem: {
        borderBottomWidth: 3,
        borderBottomColor: '#5669FF',
    },
    tabLabel: {
        fontSize: 15,
        fontWeight: '500',
        color: '#747688',
    },
    activeTabLabel: {
        color: '#5669FF',
        fontWeight: '600',
    },

    // ---------- Tab Content Container ----------
    tabContentContainer: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 40,
    },
});