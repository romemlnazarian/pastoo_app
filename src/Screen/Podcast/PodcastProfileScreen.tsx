import React from "react";
import {
  Text,
  HStack,
  Center,
  Heading,
  NativeBaseProvider,
  extendTheme,
  VStack,
  Box,
  Flex,
  Button,
  ZStack,
  Image

} from "native-base";
import { AntDesign, FontAwesome, FontAwesome5, Fontisto, Ionicons } from '@expo/vector-icons';
import { Dimensions } from "react-native";

// Define the config
const config = {
  useSystemColorMode: false,
  initialColorMode: "dark",
};

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

// extend the theme
export const theme = extendTheme({ config });

export default function MovieProfileScreen() {

  const data = {
    name: "film test 1",
    rank: 0,
    image: "https://wallpaperaccess.com/full/317501.jpg",
    description: "fdljsalkfhlkjhaglahflkhlsdkafkasdflhsdlfkhsdlfhsldfhlsdhflkasdflksadflkh"
  };

  return (
    <NativeBaseProvider>
      <Flex direction="column">
        <Box h={windowHeight * 0.92}>
          <ZStack >
            <Image opacity={0.3} source={{
              uri: data.image
            }} alt="" h={windowHeight * 0.4} w={windowWidth} />
            {/* header */}
            <VStack h={windowHeight * 0.45} alignItems="center">
              <HStack mt={windowHeight * 0.03} space={3} justifyContent="center">
                <Button size="lg" variant="ghost">
                  <FontAwesome5 name="search" size={18} color="#243d66" />
                </Button>
                <Button size="lg" variant="ghost">
                  <Text color="#243d66">
                    My List
                  </Text>
                </Button>
                <Button size="lg" variant="ghost">
                  <Text color="#243d66">
                    Live Stream
                  </Text>
                </Button>
                <Button size="lg" variant="ghost">
                  <Text color="#243d66">
                    Movies
                  </Text>
                </Button>
              </HStack>
            </VStack>
            <Box mt={windowHeight * 0.3} ml={windowHeight * 0.04} >
              <HStack>
                {/* <MaterialIcons name="filter-9-plus" size={24} color="#db632a" /> */}
                {/* <MaterialIcons name="filter-1" size={24} color="#db632ac7" /> */}
                <AntDesign name="warning" size={24} color="#db632a" />
                <Text size={24} color="#db632a">+9 years old</Text>
              </HStack>
            </Box>
            <Box mt={windowHeight * 0.348} ml={windowWidth * 0.75} >
              <Button size="lg" variant="ghost">
                <Fontisto name="play" size={windowWidth * 0.15} color="#243d66" />
              </Button>
            </Box>
          </ZStack>
          <VStack h={windowHeight * 0.45} w={windowWidth * 0.92} mt={windowHeight * 0.45} ml={windowWidth * 0.04} >
            <Heading>
              {data.name}
            </Heading>
            <Text>
              {data.description}
            </Text>
            <Box ml={windowWidth * 0.6}  >
              <HStack justifyContent="center">
                {/* bookmark button */}
                <Button size="lg" variant="ghost">
                  {/* <FontAwesome name="bookmark" size={24} color="black" /> */}
                  <FontAwesome name="bookmark-o" size={24} color="black" />
                </Button>
                {/* like button */}
                <Button size="lg" variant="ghost">
                  {/* <Ionicons name="ios-heart-outline" size={24} color="black" /> */}
                  <Ionicons name="ios-heart-sharp" size={24} color="black" />
                </Button>
                {/* like button */}
                <Button size="lg" variant="ghost">
                  <Ionicons name="md-share-social" size={24} color="black" />
                </Button>
              </HStack>
            </Box>

          </VStack>
          <Box bg="#6e61ca" mt={windowHeight * -0.125} w={windowWidth} h={windowWidth * 0.25} >
            <HStack space={3} justifyContent="center">
              <VStack >
                <Box bg="#ebedee" mt={windowHeight * -0.05} h={windowWidth * 0.25} w={windowWidth * 0.25} rounded="lg" shadow={5} >
                  <Image source={{
                    uri: data.image
                  }} alt="" h={windowWidth * 0.25} w={windowWidth * 0.25} rounded="lg" />
                </Box>
                <Center mt={windowHeight * 0.008}>
                  <Text color="#ebedee">Movie Name</Text>
                </Center>
              </VStack>
              <VStack>
                <Box bg="#ebedee" mt={windowHeight * -0.05} h={windowWidth * 0.25} w={windowWidth * 0.25} rounded="lg" shadow={5} >
                  <Image source={{
                    uri: data.image
                  }} alt="" h={windowWidth * 0.25} w={windowWidth * 0.25} rounded="lg" />
                </Box>
                <Center mt={windowHeight * 0.008}>
                  <Text color="#ebedee">Movie Name</Text>
                </Center>
              </VStack>
              <VStack>
                <Box bg="#ebedee" mt={windowHeight * -0.05} h={windowWidth * 0.25} w={windowWidth * 0.25} rounded="lg" shadow={5} >
                  <Image source={{
                    uri: data.image
                  }} alt="" h={windowWidth * 0.25} w={windowWidth * 0.25} rounded="lg" />
                </Box>
                <Center mt={windowHeight * 0.008}>
                  <Text color="#ebedee">Movie Name</Text>
                </Center>
              </VStack>
            </HStack>
          </Box>
        </Box>

        {/* Footer */}
        <Box h={windowHeight * 0.08}>
          <Box bg="#ebedee" h={windowHeight * 0.08} w={windowWidth} shadow={3} >
            <HStack space={windowWidth * 0.6} justifyContent="center">
              <Button size="lg" variant="ghost">
                <Center>
                  <FontAwesome5 name="home" size={24} color="#243d66" />
                  <Text color="#243d66">
                    Home
                  </Text>
                </Center>
              </Button>
              <Button size="lg" variant="ghost">
                <Center>
                  <FontAwesome name="user" size={24} color="#243d66" />
                  <Text color="#243d66">Profile</Text>
                </Center>
              </Button>
            </HStack>
          </Box>
        </Box>
      </Flex>
    </NativeBaseProvider>
  );
}
