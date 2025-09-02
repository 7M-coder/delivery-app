// In App.js in a new project

import * as React from "react";
import * as Progress from "react-native-progress";
import { ThemeProvider } from "tailwindcss-react-native";
import {
  View,
  Text,
  SafeAreaView,
  Image,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import {
  NavigationContainer,
  useNavigation,
  useRoute,
} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import {
  ChevronDownIcon,
  UserIcon,
  AdjustmentsHorizontalIcon,
  ChevronRightIcon,
  QuestionMarkCircleIcon,
  PlusCircleIcon,
  MinusCircleIcon,
  XCircleIcon,
} from "react-native-heroicons/outline";
import {
  StarIcon,
  MapPinIcon,
  ArrowLeftCircleIcon,
  TruckIcon,
} from "react-native-heroicons/solid";
import imageUrlBuilder from "@sanity/image-url";
import { createClient } from "@sanity/client";
import store from "./store";
import { Provider, useDispatch, useSelector } from "react-redux";
import {
  addToBasket,
  calculateTotalPrice,
  clearBasket,
  getItems,
  getSameItemsById,
  removeFromBasket,
} from "./features/basketSlice";
import { getRestaurant, setRestaurant } from "./features/restaurantSlice";
import deliveryImg from "./assets/delivery.jpg";
import LottieView from "lottie-react-native";
const client = createClient({
  projectId: "n7x4hsa3",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
});
const builder = imageUrlBuilder(client);
function urlFor(source) {
  return builder.image(source);
}
function HomeScreen() {
  const [featruedData, setFeaturedData] = React.useState([]);
  const [category, setCategory] = React.useState([]);
  const navigation = useNavigation();

  React.useLayoutEffect(() => {
    // when the UI initiated
    navigation.setOptions({
      // title: "Homepage" set the title
      headerShown: false,
    });
  }, []);
  React.useEffect(() => {
    try {
      client
        .fetch(`*[_type == "featured"] {...,}`)
        .then((data) => setFeaturedData(data));

      client
        .fetch('*[_type == "category"] {...,}')
        .then((categories) => setCategory(categories));
    } catch (error) {
      console.log(error);
    }
  }, []);
  // console.log("featured data:");
  // console.log(featruedData);
  // console.log("restaurants data: ");
  // console.log(featuredRestaurants);
  return (
    <SafeAreaView className="bg-primary">
      <ScrollView showsVerticalScrollIndicator={true}>
        {/* header */}
        <View className="flex-row">
          {/* avatar */}
          <View className="p-2">
            <Image
              source={{ url: "https://avatar.iran.liara.run/public/boy" }}
              className="w-8 p-4 bg-gray-300 rounded-full"
            />
          </View>
          {/* deliver details */}
          <View className="flex-1">
            <Text>Deliver Now</Text>
            <View className="flex-row items-center gap-1">
              <Text className="font-bold text-lg">Current Location</Text>
              <ChevronDownIcon color="black" />
            </View>
          </View>
          {/* user icon */}
          <View className="items-center p-2 justify-center">
            <UserIcon color="black" />
          </View>
        </View>
        {/* search & filter */}
        <View className="flex-row">
          <View className="p-2 rounded flex-1">
            <TextInput
              placeholder="Search for resturants"
              className="p-2 bg-gray-200"
            />
          </View>
          <View className="p-2 justify-center">
            <AdjustmentsHorizontalIcon color="black" />
          </View>
        </View>

        {/* categories */}
        <View>
          <ScrollView
            className="gap-2"
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: 8,
              paddingVertical: 8,
            }}
          >
            {category.map((cat) => {
              return (
                <View>
                  <Category
                    id={cat._id}
                    image={cat.image.asset._ref}
                    name={cat.name}
                  />
                </View>
              );
            })}
          </ScrollView>
        </View>
        {/* featured */}
        <Feature key={featruedData[0]?._id} featureId={featruedData[0]?._id} />
        <Feature key={featruedData[1]?._id} featureId={featruedData[1]?._id} />
      </ScrollView>
    </SafeAreaView>
  );
}

function Feature({ featureId }) {
  const [feature, setFeature] = React.useState([]);
  const client = createClient({
    projectId: "n7x4hsa3",
    dataset: "production",
    apiVersion: "2024-01-01",
    useCdn: false,
  });
  React.useEffect(() => {
    client
      .fetch(
        `
      *[_type == "featured" && _id == $id] {
      ...,
      resturants[]-> {
        ...,
      }
      
      }[0]
    `,
        { id: featureId }
      )
      .then((data) => setFeature(data));
  }, []);

  return (
    <View key={feature._id}>
      <View className="p-2 flex-row items-center">
        <View className="flex-1">
          <Text className="font-bold text-lg">{feature.name}</Text>
          <Text className="text-gray-500 mt-1">{feature.description}</Text>
        </View>
        <View>
          <ChevronRightIcon color="black" />
        </View>
      </View>
      <ScrollView
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          padding: 8,
        }}
        className=""
      >
        <View className="flex flex-row">
          {feature?.resturants?.map((restaurant) => {
            // console.log(restaurant._id);
            return (
              <Restaurant
                id={restaurant?._id}
                name={restaurant?.name}
                description={restaurant?.description}
                image={restaurant?.image}
                lat={restaurant?.lat}
                long={restaurant?.long}
                address={restaurant?.address}
                rating={restaurant?.rating}
              />
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}
function Restaurant({
  id,
  name,
  description,
  image,
  lat,
  long,
  address,
  rating,
}) {
  const nav = useNavigation();

  return (
    <TouchableOpacity
      key={id}
      className="rounded shadow-black shadow-lg mx-1"
      onPress={() =>
        nav.navigate("Restaurant", {
          // the data you want to pass to the other page
          id,
          name,
          description,
          image: image.asset._ref,
          lat,
          long,
          address,
          rating,
        })
      }
    >
      <View className="w-48 rounded border border-gray-300 p-1">
        <View className="">
          <Image
            source={{
              uri: urlFor(image).url(),
            }}
            className="w-full h-32 rounded"
          />
        </View>
        <View className="p-2 mt-2 space-y-1">
          <View>
            <Text className="text-lg font-bold">{name}</Text>
          </View>
          <View className="flex-row items-center gap-2">
            <StarIcon color="black" size="20" />
            <Text>{rating} . Offers</Text>
          </View>
          <View className="flex-row items-center gap-2">
            <MapPinIcon color="black" size="20" />
            <Text>Nerby . {address}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

function Category({ id, image, name }) {
  return (
    <TouchableOpacity key={id}>
      <View className="h-20 w-40 flex-row border border-gray-300 rounded p-1">
        <View className="justify-center">
          <Image
            source={{
              uri: urlFor(image).url(),
            }}
            className="w-16 h-16 rounded"
          />
        </View>
        <View className="items-center justify-center flex-1">
          <Text className="text-black font-bold text-lg">{name}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
function Dish({ id, name, price, image, desc }) {
  const [showCounter, setShowCounter] = React.useState(false);
  function handlePress() {
    setShowCounter(!showCounter);
  }
  return (
    <>
      <TouchableOpacity
        key={id}
        className="mt-4 rounded flex-row border border-gray-200"
        onPress={handlePress}
      >
        <View className="p-2 flex justify-end">
          <Image
            source={{
              uri: urlFor(image).url(),
            }}
            className="w-24 h-24 rounded"
          />
        </View>
        <View className="p-2">
          <Text className="text-xl font-bold">{name}</Text>
          <View className="bg-slate-800 border border-sky-900 rounded mt-4 p-2 w-[120px]">
            <Text className=" text-white font-bold text-center">
              {price} SAR
            </Text>
          </View>
        </View>
      </TouchableOpacity>
      {showCounter && <DishCounter data={{ id, name, price, image, desc }} />}
    </>
  );
}

function DishCounter({ data }) {
  const dispatch = useDispatch();

  const items = useSelector((state) => getSameItemsById(state, data.id));
  console.log(items);
  const addItemToBasket = () => {
    dispatch(addToBasket(data));
  };
  const removeItemFromBasket = () => {
    dispatch(removeFromBasket(data));
  };
  return (
    <View className="flex-row w-full mt-4 items-center gap-x-2">
      <TouchableOpacity
        onPress={addItemToBasket}
        className="grow flex-row justify-center bg-slate-800 p-1 rounded-full"
      >
        <PlusCircleIcon size={35} color="white" />
      </TouchableOpacity>
      <View className="font-bold text-xl bg-slate-500 w-12 h-12 justify-center items-center rounded-full">
        <Text className="font-bold text-xl text-white">{items.length}</Text>
      </View>
      <TouchableOpacity
        onPress={removeItemFromBasket}
        disabled={!items.length}
        className="grow flex-row justify-center bg-slate-800 p-1 rounded-full"
      >
        <MinusCircleIcon size={35} color="white" />
      </TouchableOpacity>
    </View>
  );
}

function Basket() {
  const basketItems = useSelector((state) => getItems(state));
  const basketPrice = useSelector((state) => calculateTotalPrice(state));
  const navigation = useNavigation();
  if (basketItems.length == 0) return null;
  return (
    <>
      <View className="absolute bottom-4 w-full h-20 flex items-center">
        <TouchableOpacity
          className="w-11/12 h-full bg-slate-800 rounded flex-row items-center px-4"
          onPress={() => navigation.navigate("Basket")}
        >
          <View className="bg-slate-400 p-2">
            <Text className="text-2xl text-center text-white">
              {basketItems.length}
            </Text>
          </View>
          <Text className="font-bold text-white text-xl grow text-center">
            View Basket
          </Text>
          <Text className="text-2xl text-center text-white">
            {basketPrice}$
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );
}
function RestaurantScreen() {
  const [dishes, setDishes] = React.useState([]);
  const route = useRoute();
  const nav = useNavigation();
  const dispatch = useDispatch();
  React.useLayoutEffect(() => {
    nav.setOptions({
      headerShown: false,
    });
  });
  const { address, description, id, image, rating, lat, long, name } =
    route.params;

  React.useEffect(() => {
    const fetchDishes = async () => {
      try {
        const res = await client.fetch(
          `*[_type == "resturant" && _id == $id] {
              dishes[]-> {
                ...,
              }
            }[0]`,
          { id }
        );
        setDishes(res.dishes);
        dispatch(
          setRestaurant({
            id,
            name,
            image,
            rating,
            address,
            description,
            dishes: res.dishes,
          })
        );
      } catch (error) {
        console.error("Error fetching dishes:", error);
      }
    };

    fetchDishes();
  }, [id, dispatch, name, image, rating, address, description]);
  const builder = imageUrlBuilder(client);
  function urlFor(source) {
    return builder.image(source);
  }

  return (
    <>
      <ScrollView>
        <View className="relative">
          <Image
            source={{
              uri: urlFor(image).url(),
            }}
            className="w-full h-56"
          />
          <View className="bg-white">
            <Text className="font-bold text-3xl m-2">{name}</Text>
            {/* {address & rating} */}
            <View className="flex-row space-x-2">
              <View className="flex-row m-2 space-x-2 items-center">
                <StarIcon color="#374151" size={22} />
                <Text className="text-lg text-gray-700">{rating}</Text>
              </View>
              <View className="flex-row m-2 space-x-2 items-center">
                <MapPinIcon color="#374151" size={22} />
                <Text className="text-lg text-gray-700">{address}</Text>
              </View>
            </View>
            {/* {description} */}

            <View className="p-2">
              <Text className="text-lg text-gray-700">{description}</Text>
            </View>
            {/* {allergy?} */}

            <View className="border-y border-gray-300 p-2">
              <TouchableOpacity className="flex-row items-center space-x-1">
                <QuestionMarkCircleIcon color="gray" opacity={0.5} />
                <Text className="text-lg">Have Food Allergy</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View className="p-2 pt-4 bg-white">
            <Text className="text-2xl font-bold">Menu</Text>
            <View className="pb-28">
              {dishes.map((dish) => {
                return (
                  <Dish
                    key={dish._id}
                    id={dish._id}
                    name={dish.name}
                    price={dish.price}
                    image={dish.image.asset._ref}
                    desc={dish.description}
                  />
                );
              })}
            </View>
          </View>
          <TouchableOpacity
            onPress={() => nav.goBack()}
            className="absolute top-14 left-5"
          >
            <ArrowLeftCircleIcon size={30} color="white" />
          </TouchableOpacity>
        </View>
      </ScrollView>
      <Basket />
    </>
  );
}
function BasketScreen() {
  const [groupedDishes, setGroupedDishes] = React.useState([]);
  const items = useSelector((state) => getItems(state));
  const restaurant = useSelector((state) => getRestaurant(state));
  const [totalPrice, setTotalPrice] = React.useState(0);
  const navigate = useNavigation();
  const dispatch = useDispatch();
  console.log("grouped dishes");
  console.log(groupedDishes);
  React.useEffect(() => {
    const group = items.reduce((accumulator, item) => {
      const { id } = item;
      if (!accumulator[id]) {
        accumulator[id] = [];
      }
      accumulator[id].push(item);
      return accumulator;
    }, {});
    const calcPrice = items.reduce((acc, item) => (acc += item.price), 0);
    setTotalPrice(calcPrice);
    setGroupedDishes(group);
  }, [items]);
  function handleRemove(id) {
    dispatch(removeFromBasket({ id }));
  }
  return (
    <SafeAreaView className="relative h-full">
      <View className="flex flex-row bg-slate-950">
        <View className="flex items-center justify-center grow">
          <Text className="font-bold mt-3 text-2xl text-white grow text-center">
            Basket
          </Text>
          <Text className="text-white text-center my-3 text-lg">
            {restaurant?.name || "No Restaurant Selected"}
          </Text>
        </View>
        <View className="absolute right-2 top-2">
          <XCircleIcon color="white" size={40} />
        </View>
      </View>
      <View className="bg-white flex gap-x-4 flex-row justify-evenly items-center border-b border-gray-200">
        <TouchableOpacity
          className="flex justify-center p-2"
          onPress={() => navigate.goBack()}
        >
          <TruckIcon color="rgb(15 23 42)" />
        </TouchableOpacity>
        <View>
          <Text className="text-slate-900">Deliver in 30-40 minutes</Text>
        </View>
        <View>
          <Text className="text-slate-900 font-bold">Change</Text>
        </View>
      </View>
      <View className="p-2 bg-white gap-y-2">
        {Object.keys(groupedDishes).length !== 0 ? (
          Object.entries(groupedDishes).map(([id, dishes]) => (
            <View className="flex-row items-center gap-2">
              <View>
                <Image
                  source={{
                    uri: urlFor(dishes[0].image).url(),
                  }}
                  className="w-12 h-12 rounded-md"
                />
              </View>
              <View className="flex-row">
                <Text className="text-slate-950 text-lg" key={id}>
                  {dishes.length}x
                </Text>
                <Text className="text-lg text-slate-950">
                  {" "}
                  {dishes[0].name}
                </Text>
              </View>
              <View className="grow">
                <Text className="text-lg text-right text-slate-950">
                  {dishes[0].price}$
                </Text>
              </View>
              <TouchableOpacity onPress={() => handleRemove(id)}>
                <Text>Remove</Text>
              </TouchableOpacity>
            </View>
          ))
        ) : (
          <Text>Your basket is empty</Text>
        )}
      </View>
      <Total subtotal={totalPrice} />
    </SafeAreaView>
  );
}
function Total({ subtotal }) {
  const navigation = useNavigation();
  const deliveryFee = 5.75;
  const total = subtotal + deliveryFee;
  const dispatch = useDispatch();

  const handlePlaceOrder = () => {
    navigation.navigate("prepare");
    dispatch(clearBasket());
  };

  return (
    <View className="bg-white p-2 h-52 w-full absolute bottom-0 flex justify-center">
      <View className="flex gap-4">
        <View className="flex flex-row justify-between items-center">
          <Text className="text-md font-bold text-gray-500">Subtotal</Text>
          <Text className="text-md text-gray-500">{subtotal}$</Text>
        </View>
        <View className="flex flex-row justify-between items-center">
          <Text className="text-md font-bold text-gray-500">Delivery Fee</Text>
          <Text className="text-md text-gray-500">{deliveryFee}$</Text>
        </View>
        <View className="flex flex-row justify-between items-center">
          <Text className="text-md font-bold">Order Total</Text>
          <Text className="text-md">{total}$</Text>
        </View>
        <TouchableOpacity
          onPress={handlePlaceOrder}
          className="bg-slate-950 h-12 rounded-md flex justify-center"
        >
          <Text className="text-white text-center flex font-bold">
            Place Order
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function PrepareScreen() {
  const [currentProgress, setCurrentProgress] = React.useState(0);
  const navigation = useNavigation();

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentProgress((prevProgress) => {
        if (prevProgress >= 1) {
          clearInterval(timer);
          return 1;
        }
        return prevProgress + 0.1;
      });
    }, 500);
    return () => clearInterval(timer);
  }, []);

  React.useEffect(() => {
    if (currentProgress >= 1) {
      navigation.navigate("Home");
    }
  }, [currentProgress]);
  return (
    <SafeAreaView className="h-full bg-yellow-500">
      <View className="flex items-center justify-center">
        <LottieView
          source={require("./assets/Animation Delivery on a Bike.json")}
          autoPlay
          loop
          style={{ width: 500, height: 500 }}
        />
        <Text className="text-3xl font-bold">
          Waiting for restaurant to accept your order!
        </Text>
        <Progress.Bar
          style={{ marginTop: 20 }}
          progress={currentProgress}
          color="blue"
          width={200}
        />
      </View>
    </SafeAreaView>
  );
}
const Stack = createNativeStackNavigator();

function App() {
  return (
    <ThemeProvider>
      <Provider store={store}>
        <NavigationContainer>
          <Stack.Navigator>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Restaurant" component={RestaurantScreen} />
            <Stack.Screen
              name="Basket"
              component={BasketScreen}
              options={{ presentation: "modal", headerShown: false }}
            />
            <Stack.Screen
              name="prepare"
              component={PrepareScreen}
              options={{ headerShown: false, presentation: "fullScreenModal" }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </Provider>
    </ThemeProvider>
  );
}

export default App;
