import React from "react";
import {
  Text,
  HStack,
  Center,
  Heading,
  Switch,
  NativeBaseProvider,
  extendTheme,
  VStack,
  Box,
  Flex,
  Button,
  ZStack,
  SectionList,
  Image

} from "native-base";
import { AntDesign, FontAwesome, FontAwesome5 } from '@expo/vector-icons';
import { Platform, Dimensions } from "react-native";

// Define the config
const config = {
  useSystemColorMode: false,
  initialColorMode: "dark",
};

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

// extend the theme
export const theme = extendTheme({ config });

export default function MoviesScreen() {
  const slider = [
    { image: "http://upd.cooldl.net/raul/Rozi-Rozegari-Merikh.jpg" },
    { image: "https://img9.irna.ir/d/r2/2022/08/04/4/169835808.jpg?ts=1659601098651" },
    { image: "https://cdn.zoomg.ir/2021/12/joker-poster.jpg?w=1300" },
  ]
  const data = [{
    title: "Cyan",
    test: "betoche",
    data: [{
      name: "film test 1",
      rank: 0,
      image: "https://wallpaperaccess.com/full/317501.jpg",
      description: ""
    },
    {
      name: "film test 2",
      rank: 2,
      image: "http://upd.cooldl.net/raul/Rozi-Rozegari-Merikh.jpg",
      description: ""
    },
    {
      name: "film test 3",
      rank: 3,
      image: "http://upd.cooldl.net/raul/Rozi-Rozegari-Merikh.jpg",
      description: ""
    },
    {
      name: "film test 4",
      rank: 3,
      image: "http://upd.cooldl.net/raul/Rozi-Rozegari-Merikh.jpg",
      description: ""
    }
    ]
  }, {
    title: "Yellow",
    test: "fosh",
    data: [
      {
        name: "film test",
        rank: 4,
        image: "http://upd.cooldl.net/raul/Rozi-Rozegari-Merikh.jpg",
        description: ""
      },
      {
        name: "film test",
        rank: 5,
        image: "http://upd.cooldl.net/raul/Rozi-Rozegari-Merikh.jpg",
        description: ""
      },
      {
        name: "film test",
        rank: 3,
        image: "http://upd.cooldl.net/raul/Rozi-Rozegari-Merikh.jpg",
        description: ""
      },
      {
        name: "film test",
        rank: 3,
        image: "http://upd.cooldl.net/raul/Rozi-Rozegari-Merikh.jpg",
        description: ""
      }

    ]
  }, {
    title: "Violet",
    test: "best",
    data: [{
      name: "film test",
      rank: 3,
      image: "http://upd.cooldl.net/raul/Rozi-Rozegari-Merikh.jpg",
      description: ""
    },
    {
      name: "film test",
      rank: 3,
      image: "http://upd.cooldl.net/raul/Rozi-Rozegari-Merikh.jpg",
      description: ""
    },
    {
      name: "film test",
      rank: 3,
      image: "http://upd.cooldl.net/raul/Rozi-Rozegari-Merikh.jpg",
      description: ""
    },
    {
      name: "film test",
      rank: 3,
      image: "http://upd.cooldl.net/raul/Rozi-Rozegari-Merikh.jpg",
      description: ""
    }
    ]
  }];

  return (
    <NativeBaseProvider>
      <Flex direction="column">
        <Box h={windowHeight * 0.92}>
          {/* header */}
          <VStack h={windowHeight * 0.45} bg="#ebedee" alignItems="center">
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
              <Button bg={"#c282fa"} size="lg" variant="ghost">
                <Text color="#243d66">
                  Movies
                </Text>
              </Button>
            </HStack>
          </VStack>

          {/* slider */}
          <VStack alignItems="center">
            <Box mt={windowHeight * -0.38}>
              <ZStack mt="3" ml={Platform.OS == "ios" ? windowHeight * -0.2725 : windowHeight * -0.257} >
                <Box bg="#243d66" h={windowHeight * 0.2} w={windowWidth * 0.97} mt="10" rounded="lg" shadow={3} >
                  <Image source={{
                    uri: slider[0].image
                  }} alt="" h={windowHeight * 0.2} w={windowWidth * 0.97} rounded="lg" />
                </Box>
                <Box bg="#6e61ca" mt="5" ml="5" h={windowHeight * 0.26} w={windowWidth * 0.865} rounded="lg" shadow={5} >
                  <Image source={{
                    uri: slider[1].image
                  }} alt="" h={windowHeight * 0.26} w={windowWidth * 0.865} rounded="lg" />
                </Box>
                <Box bg="#c282fa" ml="10" h={windowHeight * 0.32} w={windowWidth * 0.76} rounded="lg" shadow={7} >
                  <Image source={{
                    uri: slider[2].image
                  }} alt="" h={windowHeight * 0.32} w={windowWidth * 0.76} rounded="lg" />
                </Box>
              </ZStack>
            </Box>
          </VStack>

          <VStack bg="#ebedee" alignItems="center">
            <HStack h={windowHeight * 0.07} space={3} justifyContent="center">
              <Heading fontSize="xl" w={windowWidth * 0.35} color="#243d66">
                Serial List
              </Heading>
              <Switch offTrackColor="#6e61ca" onTrackColor="#c282fa" onThumbColor="#6e61ca" offThumbColor="#c282fa" />
            </HStack>
          </VStack>

          {/* movie List */}
          <VStack mt={windowHeight * 0.001} h={windowHeight * 0.55} alignItems="center">
            <SectionList maxH={windowHeight * 0.55} h="100%" maxW={windowWidth} w="100%" mb="4" sections={data} keyExtractor={(item, index) => item + index}
              renderItem={
                ({ item }) =>
                  <Box h={windowHeight * 0.25}>
                    <ZStack mt="3" ml={windowWidth * 0.015} >
                      <Box bg="#ebedee" h={windowHeight * 0.2} w={windowWidth * 0.97} mt="10" rounded="lg" shadow={3} />
                      <Box bg="#ebedee" mt="5" ml="5" h={windowHeight * 0.2} w={windowHeight * 0.2} rounded="lg" shadow={5}>
                        <Image source={{
                          uri: item.image
                        }} alt="" h={windowHeight * 0.2} w={windowHeight * 0.2} rounded="lg" />
                      </Box>
                      <Box bg="#ebedee" mt="10" ml={windowWidth * 0.45} h={windowHeight * 0.2} w={windowWidth * 0.5} rounded="lg">
                        <HStack space={3}>
                          <VStack>
                            <Heading fontSize="xl" mt="8" pb="4" w={windowWidth * 0.35} color="#243d66">
                              {item.name}
                            </Heading>
                            <HStack mt={windowHeight * 0.03} space={1}>
                              {/* {console.log(item)} */}
                              {item.rank > 0 ? <FontAwesome name="star" size={24} color="#243d66" /> : null}
                              {item.rank > 1 ? <FontAwesome name="star" size={24} color="#243d66" /> : null}
                              {item.rank > 2 ? <FontAwesome name="star" size={24} color="#243d66" /> : null}
                              {item.rank > 3 ? <FontAwesome name="star" size={24} color="#243d66" /> : null}
                              {item.rank > 4 ? <FontAwesome name="star" size={24} color="#243d66" /> : null}
                            </HStack>
                          </VStack>
                          <Button mt={windowHeight * 0.08} size="lg" variant="ghost">
                            <AntDesign name="rightcircle" size={24} color="#243d66" />
                          </Button>
                        </HStack>
                      </Box>
                    </ZStack>
                  </Box>
              }

              renderSectionHeader={({
                section: {
                  test
                }
              }) => <Center>
                  {/* <Heading fontSize="xl" mt="8" pb="4">
                {test}
              </Heading> */}
                </Center>} />
          </VStack>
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
