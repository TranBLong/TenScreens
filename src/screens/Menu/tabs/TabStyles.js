import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    tabContainer: {
        paddingTop: 10,
    },

    // ---------- ABOUT TAB ----------
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#120D26',
        marginBottom: 10,
    },
    aboutText: {
        fontSize: 16,
        color: '#3C3E56',
        lineHeight: 23,
    },
    readMoreText: {
        color: '#5669FF',
        fontWeight: '500',
    },

    // Interest Section (My Profile)
    interestHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 24,
        marginBottom: 14,
    },
    changeBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#EAE8FF',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 14,
    },
    changeBtnText: {
        fontSize: 11,
        color: '#5669FF',
        fontWeight: '600',
        marginLeft: 4,
    },
    interestContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    interestPill: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 18,
    },
    interestLabel: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '600',
    },

    // ---------- EVENT TAB ----------
    eventList: {
        paddingTop: 4,
    },
    eventCard: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 10,
        marginBottom: 14,
        elevation: 3,
        shadowColor: '#505588',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 10,
    },
    eventImage: {
        width: 80,
        height: 80,
        borderRadius: 12,
    },
    eventInfo: {
        flex: 1,
        marginLeft: 14,
        justifyContent: 'center',
    },
    eventDate: {
        fontSize: 12,
        fontWeight: '400',
        color: '#5669FF',
        textTransform: 'uppercase',
        marginBottom: 4,
    },
    eventTitle: {
        fontSize: 18,
        fontWeight: '500',
        color: '#120D26',
        lineHeight: 20,
    },

    // ---------- REVIEW TAB ----------
    reviewList: {
        paddingTop: 4,
    },
    reviewCard: {
        marginBottom: 20,
    },
    reviewHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    reviewerInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    reviewerAvatar: {
        width: 38,
        height: 38,
        borderRadius: 19,
        marginRight: 10,
    },
    reviewerName: {
        fontSize: 18,
        fontWeight: '600',
        color: '#120D26',
    },
    reviewDate: {
        fontSize: 15,
        color: '#ADAFBB',
    },
    starsRow: {
        flexDirection: 'row',
        marginVertical: 4,
    },
    reviewText: {
        fontSize: 14,
        color: '#3C3E56',
        lineHeight: 22,
        marginTop: 4,
    },
});