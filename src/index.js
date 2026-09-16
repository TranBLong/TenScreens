import React, { useState } from "react";
import {
  SplashScreen,
  OnboardingScreen,
  HomeScreens,
  SignInScreen,
  SignUpScreen,
  VerificationScreen,
  ResetPasswordScreen,
  MenuScreen,
  PushDrawerLayout,
  EventDetailsScreen,
  MapViewScreen,
  SearchScreen,
  EmptyEventScreen,
  SeeAllEventsScreen,
  ProfileScreen, // 1. Import thêm ProfileScreen từ link.js
} from "./screens/link";

export default function MainApp() {
  const [currentScreen, setCurrentScreen] = useState("splash");
  const [verifySource, setVerifySource] = useState("signup");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  // State lưu nguồn mở EventDetails ('home', 'map', 'seeAllEvents', 'profile')
  const [eventSource, setEventSource] = useState("home");

  if (currentScreen === "splash") {
    return <SplashScreen onNext={() => setCurrentScreen("onboarding")} />;
  }
  if (currentScreen === "onboarding") {
    return <OnboardingScreen onFinish={() => setCurrentScreen("signin")} />;
  }
  if (currentScreen === "signin") {
    return (
      <SignInScreen
        onNavigateSignUp={() => setCurrentScreen("signup")}
        onSignInSuccess={() => setCurrentScreen("home")}
        onNavigateResetPassword={() => setCurrentScreen("resetPassword")}
      />
    );
  }
  if (currentScreen === "signup") {
    return (
      <SignUpScreen
        onNavigateSignIn={() => setCurrentScreen("signin")}
        onSignUpSuccess={() => {
          setVerifySource("signup");
          setCurrentScreen("verification");
        }}
        onBack={() => setCurrentScreen("signin")}
      />
    );
  }
  if (currentScreen === "resetPassword") {
    return (
      <ResetPasswordScreen
        onBack={() => setCurrentScreen("signin")}
        onSendSuccess={() => {
          setVerifySource("resetPassword");
          setCurrentScreen("verification");
        }}
      />
    );
  }
  if (currentScreen === "verification") {
    return (
      <VerificationScreen
        onBack={() => setCurrentScreen(verifySource === "signup" ? "signup" : "resetPassword")}
        onVerifySuccess={() => {
          if (verifySource === "signup") {
            setCurrentScreen("home");
          } else {
            setCurrentScreen("signin");
          }
        }}
      />
    );
  }

  // Màn hình Chi tiết sự kiện
  if (currentScreen === "eventDetails") {
    return (
      <EventDetailsScreen
        navigation={{
          // Quay lại đúng màn hình trước đó
          goBack: () => setCurrentScreen(eventSource),
        }}
        route={{
          params: { eventData: selectedEvent },
        }}
      />
    );
  }

  // Màn hình Bản đồ
  if (currentScreen === "map") {
    return (
      <MapViewScreen
        navigation={{
          goBack: () => setCurrentScreen("home"),
          navigate: (screen, params) => {
            if (screen === "EventDetails") {
              setSelectedEvent(params?.eventData || null);
              setEventSource("map");
              setCurrentScreen("eventDetails");
            }
          },
        }}
      />
    );
  }

  // Màn hình Search
  if (currentScreen === "search") {
    return (
      <SearchScreen
        navigation={{
          goBack: () => setCurrentScreen("home"),
        }}
      />
    );
  }

  // Màn hình Empty Events
  if (currentScreen === "emptyEvent") {
    return (
      <EmptyEventScreen
        navigation={{
          goBack: () => setCurrentScreen("home"),
          navigate: (screen) => {
            if (screen === "home") {
              setCurrentScreen("home");
            } else if (screen === "SeeAllEvents") {
              setCurrentScreen("seeAllEvents");
            }
          },
        }}
      />
    );
  }

  // Màn hình See All Events
  if (currentScreen === "seeAllEvents") {
    return (
      <SeeAllEventsScreen
        navigation={{
          goBack: () => setCurrentScreen("emptyEvent"),
          navigate: (screen, params) => {
            if (screen === "search") setCurrentScreen("search");
            else if (screen === "EventDetails") {
              setSelectedEvent(params?.eventData || null);
              setEventSource("seeAllEvents");
              setCurrentScreen("eventDetails");
            }
          },
        }}
      />
    );
  }

  // THÊM MỚI: Màn hình Profile
  if (currentScreen === "profile") {
    return (
      <ProfileScreen
        isMyProfile={true}
        navigation={{
          goBack: () => setCurrentScreen("home"),
          navigate: (screen, params) => {
            if (screen === "EventDetails") {
              setSelectedEvent(params?.eventData || null);
              setEventSource("profile");
              setCurrentScreen("eventDetails");
            }
          },
        }}
      />
    );
  }

  // Mặc định (currentScreen === "home")
  return (
    <PushDrawerLayout
      isOpen={isMenuOpen}
      onClose={() => setIsMenuOpen(false)}
      menu={
        <MenuScreen
          navigation={{
            navigate: (screen) => {
              setIsMenuOpen(false);
              if (screen === "map" || screen === "MapViewScreen") {
                setCurrentScreen("map");
              } else if (screen === "Profile" || screen === "profile" || screen === "MyProfile") {
                setCurrentScreen("profile");
              } else if (screen === "signin" || screen === "SignOut") {
                setCurrentScreen("signin");
              }
            },
            goBack: () => setIsMenuOpen(false),
          }}
        />
      }
    >
      <HomeScreens
        navigation={{
          dispatch: () => setIsMenuOpen(true),
          navigate: (screen, params) => {
            if (screen === "Menu" || screen === "Drawer") {
              setIsMenuOpen(true);
            } else if (screen === "EventDetails") {
              setSelectedEvent(params?.eventData || null);
              setEventSource("home");
              setCurrentScreen("eventDetails");
            } else if (screen === "MapViewScreen" || screen === "map") {
              setCurrentScreen("map");
            } else if (screen === "search") {
              setCurrentScreen("search");
            } else if (screen === "EmptyEventScreen") {
              setCurrentScreen("emptyEvent");
            } else if (screen === "Profile" || screen === "profile") {
              // THÊM MỚI: Bắt sự kiện chuyển sang Profile từ Bottom Tab
              setCurrentScreen("profile");
            }
          },
        }}
      />
    </PushDrawerLayout>
  );
}