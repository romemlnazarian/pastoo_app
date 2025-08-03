import sys
import os

from colorama import Fore, Back, Style

debugMode = True

name = ""
root = "../src/"
Navigation = "Navigation"
Screen = "Screen"
Logic = "Logic"

fileName = ""
argkey = "" 
params = {} 
for arg in sys.argv:
    if fileName == "":
        fileName = arg
    else:
        if argkey == "": 
            argkey = arg
            switch=False
            try:
                switch=  {
                    '--help': True,
                    '-all': True,
                    '-s': True,
                    '-l': True,
                    '-nav': True,
                    '-test':True
                }[arg]
            except: 
                switch= False
            if switch:
                params[argkey] = True
                argkey = ""
        else: 
            params[argkey] = arg
            argkey = ""
if debugMode:
    print(params)

########### functions

def create_screen_file():
    print("Create Screen file: "+root+Screen+"/"+params["-c"]+"/"+name+".tsx")
    f = open(root+Screen+"/"+params["-c"]+"/"+name+".tsx", "w")

    f.write("import React, {useEffect, useState, useMemo} from 'react';"+"\n")
    f.write("import {"+"\n")
    f.write("   View,"+"\n")
    f.write("   Text,"+"\n")
    f.write("   Dimensions,"+"\n")
    f.write("} from 'react-native';"+"\n")
    f.write("import Styles,{mediumFont} from '../../Utils/Styles';"+"\n")
    f.write("import color from '../../Utils/Color';"+"\n")
    f.write("import {en, fa} from '../../Utils/Language/i18n';"+"\n")
    f.write("import { "+name+"Logic } from '../../Logic/"+params["-c"]+"/"+name+"Logic';"+"\n")
    f.write("\n")

    f.write("//const Height = Dimensions.get('window').height;"+"\n")
    f.write("//const Width = Dimensions.get('window').width;"+"\n")
    f.write("\n")

    f.write("const "+name+" = () => {"+"\n")
    f.write("   const {lang} = "+name+"Logic()"+"\n")
    f.write(""+"\n")
    f.write(""+"\n")
    f.write(""+"\n")

    f.write("   return ("+"\n")
    f.write("       <View style={Styles.container}>"+"\n")
    f.write("           <Text>test</Text>"+"\n")
    f.write("       </View>"+"\n")
    f.write("   );"+"\n")

    f.write("};"+"\n")
    f.write("export default "+name+";"+"\n")
    f.close()
    print(Fore.WHITE+Back.GREEN+" Done! "+Back.RESET+Fore.RESET+"  "+name+".tsx")

def create_Logic_file():

    print("Create Logic file: "+root+Logic+"/"+params["-c"]+"/"+name+"Logic.tsx")
    f = open(root+Logic+"/"+params["-c"]+"/"+name+"Logic.tsx", "w")

    f.write("import React, {useState,useEffect} from 'react';"+"\n")
    f.write("import {useSelector, useDispatch} from 'react-redux';"+"\n")
    f.write("import {useNavigation} from '@react-navigation/native';"+"\n")
    f.write("import {en, fa} from '../../Utils/Language/i18n';"+"\n")
    f.write("import Icon from 'react-native-vector-icons/AntDesign';"+"\n")
    f.write("import {useBackHandler} from '../../Helpers/Backhandler';"+"\n")
    f.write("\n")
    f.write("export const "+name+"Logic = () => {"+"\n")
    
    f.write("   const lang = useSelector((state: any) => state.Lang.Language);"+"\n")
    f.write("   const dispatch = useDispatch();"+"\n")
    f.write("   const navigation = useNavigation();"+"\n")
    f.write("\n")

    f.write("   useEffect(() => {"+"\n")
    f.write("       navigation.setOptions({"+"\n")
    f.write("           //TODO: navigation.setOptions"+"\n")        
    f.write("           // title: '' ,"+"\n")
    f.write("           // pervious: ,"+"\n")
    f.write("           // arrowright: true,"+"\n")
    f.write("           // Addtext: lang == 'fa' ? fa.findjob : en.findjob,"+"\n")
    f.write("           // onClick: ,"+"\n")
    f.write("       });"+"\n")
    f.write("   }, []);"+"\n")
    f.write("\n")

    f.write("   useBackHandler(onBackPress);"+"\n")
    f.write("   function onBackPress() {"+"\n")
    f.write("       navigation.goBack()"+"\n")
    f.write("       return true;"+"\n")
    f.write("   }"+"\n")
    f.write("\n")

    f.write("   return {"+"\n")
    f.write("       lang, "+"\n")
    f.write("   }"+"\n")
    
    f.write("};"+"\n")
    f.close()
    print(Fore.WHITE+Back.GREEN+" Done! "+Back.RESET+Fore.RESET+"  "+name+"Logic.tsx")

########### END functions

# help of the command 
if "--help" in params:
    helpStr = "\n\n\n"
    helpStr = "salam reomel"
    helpStr += "\n"
    print(helpStr)
    exit(); 

print(Fore.BLUE)
helpStr = "\n\n\n"
helpStr +="                        ####### \n"
helpStr +="                    ################                   \n"
helpStr +="                #########     #########               \n"
helpStr +="            #########             ##########          \n"
helpStr +="        #########        ######        #########      \n"
helpStr +="       ##########################################     \n"
helpStr +="      #####      #####################       #####    \n"
helpStr +="      #####          ##############          #####    \n"
helpStr +="      #####    ###       ######       ###    #####    \n"
helpStr +="      #####    #######            #######    #####    \n"
helpStr +="      #####    ###########    ###########    #####    \n"
helpStr +="      #####    ##########################    #####    \n"
helpStr +="      #####    ##########################    #####    \n"
helpStr +="      #####      ######################     ######    \n"
helpStr +="       ######        #############        #######     \n"
helpStr +="         #########        ####       #########        \n"
helpStr +="              #########          #########            \n"
helpStr +="                  ######### #########                 \n"
helpStr +="                       #########  \n"
helpStr +="\n"
helpStr +="                 Wellcome to Creator!\n"+Fore.MAGENTA
helpStr += "       this command created by Peyman Valikhanli \n"
helpStr += "         Email: peymanvalikhanli2012@gmail.com\n"
helpStr += "                      2021-10-18\n"
helpStr += Fore.GREEN
helpStr += "_________________________________________________________\n"
helpStr += "\n"+Fore.RESET
print(helpStr)

# check project root
if os.path.isdir(root) == False:
    print(Fore.RED+"Erorr:"+Fore.RESET+" Not found 'src' directories")
    exit()

# check project root/Screen
if os.path.isdir(root+Screen) == False:
    path = os.path.join(root, Screen)
    os.mkdir(path)

# check project root/Logic
if os.path.isdir(root+Logic) == False:
    path = os.path.join(root, Logic)
    os.mkdir(path)

# test code
if "-nav" in params:
    mypath = root+Screen+"/"+params["-c"]
    onlyfiles = [f for f in os.listdir(mypath) if os.path.isfile(os.path.join(mypath, f))]
    # print(onlyfiles)

    my_file = open(root+Navigation+"/Navigation.tsx")
    string_list = my_file.readlines()
    my_file.close()
    f = open(root+Navigation+"/Navigation1.tsx", "w")

    for line in string_list:
        f.write(line)
        if line.find("export type StachParams = {") != -1 :
            print(line)
            for file in onlyfiles:
                classNamme = file.replace(".tsx","")
                classNamme = classNamme.lower()
                f.write(classNamme+"?: undefined;"+"\n")

        if line.find("const Tabs = createBottomTabNavigator<TabParamList>();") != -1 :
            print(line)
            f.write("//-----------------"+params["-c"]+"-------------------//"+"\n")
            for file in onlyfiles:
                classNamme = file.replace(".tsx","")
                f.write("import "+classNamme+" from '../Screen/"+params["-c"]+"/"+classNamme+"';"+"\n")

        if line.find("import Headerscomponent from './Headers';") != -1 :
            print(line)
            f.write("//export const Screen"+"\n")
            f.write("const "+params["-c"]+"Screen = () => {"+"\n")
            f.write("   return ("+"\n")
            f.write("       <Stack.Navigator"+"\n")
            f.write("           screenOptions={ {"+"\n")
            f.write("               header: props => <Headerscomponent {...props} />,"+"\n")
            f.write("            } }>"+"\n")
            for file in onlyfiles:
                classNamme = file.replace(".tsx","")
                classNamme_low = classNamme.lower()
                f.write('           <Stack.Screen component={ '+classNamme+' } name="'+classNamme_low+'" />'+"\n")
            f.write("       </Stack.Navigator>"+"\n")
            f.write("   );"+"\n")
            f.write("};"+"\n")

        if line.find("show first screen") != -1 :
            print(line)
            classNamme = onlyfiles[0].replace(".tsx","")
            classNamme_low = classNamme.lower()
            f.write("       <Stack.Screen component={"+params["-c"]+'Screen} name="'+classNamme_low+'" />'+"\n")
    
    f.close()
    exit()

# check and create Category 
if "-c" in params:
    print("Catgory: "+ params["-c"])
    if os.path.isdir(root+Screen+"/"+params["-c"])== False:
        path = os.path.join(root, Screen+"/"+params["-c"])
        os.mkdir(path)
    if os.path.isdir(root+Logic+"/"+params["-c"])== False:
        path = os.path.join(root, Logic+"/"+params["-c"])
        os.mkdir(path)

if "name" in params:
    name = params["name"]
    print("Name: "+ name)
    print("\n")
else:
    print(Fore.RED+"Erorr:"+Fore.RESET+" Please select name parameter")
    exit()

# check and create all file 
if "-all" in params:
    create_screen_file(); 
    create_Logic_file(); 

# check and create Screen 
if "-s" in params:
    create_screen_file(); 

# check and create Logic 
if "-L" in params:
    create_Logic_file(); 

# END Code
print("\n\n\nDone!!\n\n")



