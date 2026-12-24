# Food data

The Diet page knows 595 foods under 2,325 names, in English and in common Hindi, Telugu, Tamil, Kannada, Malayalam and Bengali spellings. This page says where the numbers come from, how they were checked and what they can't tell you.

## How a dish is worked out

523 of the foods are calculated from a recipe: the raw ingredients in grams and the weight of the finished dish. That matters because cooking changes weight. 100 g of raw rice becomes about 275 g on the plate, and a curry thickens as water boils off. Tables that skip this step give wrong numbers per 100 g of cooked food.

Oil that a fried food soaks up is counted as an ingredient. In the app you can switch any dish between less oil, normal and rich, or open its recipe and change it to match your kitchen.

## Sources

- **Raw ingredients:** Indian Food Composition Tables 2017, ICMR-National Institute of Nutrition, Hyderabad (T. Longvah and others), read through the MIT-licensed [`@ifct2017/compositions`](https://www.npmjs.com/package/@ifct2017/compositions) package.
- **Foods that table leaves out**, such as oats, chickpeas and skinless chicken: [USDA FoodData Central](https://fdc.nal.usda.gov/), public domain.
- **Packets, bread, paneer, curd and butter:** the printed labels of Indian products, collected in [Open Food Facts](https://in.openfoodfacts.org/) (Open Database License). Where several brands were available the middle value is used. Labels whose calories didn't match their own macros were left out. These values stay under that licence. A few packets with no usable label use typical values.

Calories are worked out one way for every calculated food, using the FAO factors: 4 kcal per gram of protein and of carbohydrate, 9 per gram of fat and 2 per gram of fibre. Carbohydrate is shown without fibre.

## Checks

- Every ingredient's calories were compared with its own protein, fat and carbohydrate. This caught a misprint in the source table: raw chicken leg is listed at 384 kcal, but its macros add up to about 191.
- Every dish has to come out with a believable water content for its kind, which catches wrong cooked weights.
- 48 dishes were compared with official figures for the same dish, 55 comparisons in all: the UK government's CoFID 2021 and the US government's FNDDS. Where a source lists a dish twice, the average is used. The middle difference is **7%**. 39 are within 15% and 47 within 25%. The larger gaps are mostly different recipes, for example a US biryani made with very little fat. These figures were known while the recipes were being written, so this shows that the numbers agree. It isn't an independent laboratory test.

| Dish | Compared with | Here, kcal per 100 g | Official | Difference |
| --- | --- | ---: | ---: | ---: |
| Aloo fry | UK | 159 | 118 | +35% |
| Aloo gobi | UK | 105 | 95 | +10% |
| Basmati rice | UK | 120 | 117 | +3% |
| Bhindi fry | UK | 120 | 71 | +69% |
| Boiled chicken | US | 160 | 177 | -10% |
| Boiled chickpeas | US | 157 | 164 | -4% |
| Boiled rajma | US | 132 | 127 | +4% |
| Chana dal curry | UK | 124 | 152 | -18% |
| Chana masala | UK | 126 | 112 | +13% |
| Chicken biryani | UK | 163 | 163 | +0% |
| Chicken biryani | US | 163 | 104 | +57% |
| Chicken curry | UK | 129 | 147 | -12% |
| Chicken curry | US | 129 | 107 | +20% |
| Chicken korma | UK | 155 | 127 | +22% |
| Chicken tikka masala | UK | 142 | 156 | -9% |
| Cucumber raita | UK | 53 | 57 | -7% |
| Dal tadka | US | 102 | 128 | -20% |
| Fish curry | UK | 129 | 139 | -7% |
| Fish curry | US | 129 | 93 | +39% |
| Fried chicken | US | 290 | 273 | +6% |
| Gajar halwa | UK | 288 | 354 | -19% |
| Grilled chicken breast | US | 155 | 165 | -6% |
| Grilled chicken with skin | US | 246 | 239 | +3% |
| Gulab jamun | UK | 308 | 290 | +6% |
| Idli | US | 133 | 128 | +4% |
| Jalebi | UK | 385 | 369 | +4% |
| Jeera rice | UK | 152 | 134 | +14% |
| Keema samosa | UK | 267 | 272 | -2% |
| Masala dosa | US | 172 | 184 | -6% |
| Masoor dal | UK | 101 | 142 | -29% |
| Medu vada | US | 273 | 266 | +3% |
| Milk barfi | UK | 353 | 292 | +21% |
| Mixed veg curry | UK | 98 | 105 | -6% |
| Mixed veg curry | US | 98 | 86 | +14% |
| Mutton biryani | UK | 175 | 195 | -10% |
| Mutton biryani | US | 175 | 145 | +21% |
| Mutton rogan josh | UK | 159 | 149 | +7% |
| Naan | UK | 289 | 285 | +1% |
| Naan | US | 289 | 301 | -4% |
| Onion pakora | UK | 281 | 173 | +63% |
| Palak paneer | US | 143 | 101 | +42% |
| Pizza, cheese | US | 275 | 266 | +3% |
| Plain dosa | US | 219 | 210 | +4% |
| Plain paratha | UK | 337 | 333 | +1% |
| Plain paratha | US | 337 | 326 | +3% |
| Prawn curry | UK | 122 | 118 | +3% |
| Puri | US | 425 | 409 | +4% |
| Rice | US | 129 | 130 | -1% |
| Roti (phulka) | UK | 224 | 202 | +11% |
| Roti with ghee | UK | 271 | 328 | -17% |
| Samosa | US | 304 | 310 | -2% |
| Sooji halwa | UK | 321 | 342 | -6% |
| Sweet lassi | UK | 70 | 65 | +8% |
| Tandoori chicken | UK | 211 | 214 | -2% |
| Veg biryani | US | 145 | 109 | +33% |

## What it can't know

No table knows what is in your bowl. A home curry can differ from the usual recipe by 15% or more, and a restaurant one by more than that. The app shows a likely range next to each number for that reason. To narrow it down:

1. Weigh food in grams when you can. Guessing a bowl is the biggest source of error.
2. Measure your own katori, glass and roti once under Diet, Meal plan.
3. Save a recipe for what you eat often, such as mess dal, with its cooked weight.
4. Log food and weight for a few weeks. "What your body burns" is then worked out from your own data, which also evens out steady mistakes in logging.

This is for everyday tracking. It isn't medical advice.

## The ingredient table

| Ingredient | Protein g | Fat g | Carbohydrate g | Fibre g | Source |
| --- | ---: | ---: | ---: | ---: | --- |
| White rice | 7.9 | 0.5 | 78.2 | 2.8 | IFCT 2017 A015 |
| Parboiled rice | 7.8 | 0.6 | 77.2 | 3.7 | IFCT 2017 A014 |
| Brown rice | 9.2 | 1.2 | 74.8 | 4.4 | IFCT 2017 A013 |
| Flattened rice (poha) | 7.4 | 1.1 | 76.8 | 3.5 | IFCT 2017 A011 |
| Puffed rice | 7.5 | 1.6 | 77.7 | 2.6 | IFCT 2017 A012 |
| Wheat flour (atta) | 10.6 | 1.5 | 64.2 | 11.4 | IFCT 2017 A019 |
| Refined flour (maida) | 10.4 | 0.8 | 74.3 | 2.8 | IFCT 2017 A018 |
| Semolina (rava) | 11.4 | 0.7 | 68.4 | 9.7 | IFCT 2017 A022 |
| Broken wheat | 10.8 | 1.4 | 69.1 | 8.8 | IFCT 2017 A021 |
| Vermicelli | 9.7 | 0.5 | 70.4 | 9.3 | IFCT 2017 A023 |
| Bajra | 11 | 5.4 | 61.8 | 11.5 | IFCT 2017 A003 |
| Jowar | 10 | 1.7 | 67.7 | 10.2 | IFCT 2017 A005 |
| Ragi | 7.2 | 1.9 | 66.8 | 11.2 | IFCT 2017 A010 |
| Maize flour | 8.8 | 3.8 | 64.8 | 12.2 | IFCT 2017 A006 |
| Sweet corn | 4.2 | 1.4 | 16.4 | 3.3 | IFCT 2017 A008 |
| Corn cob kernels | 3.6 | 1.4 | 22.7 | 3.7 | IFCT 2017 A007 |
| Quinoa | 13.1 | 5.5 | 53.6 | 14.7 | IFCT 2017 A009 |
| Oats | 13.2 | 6.5 | 57.6 | 10.1 | USDA 173904 |
| Dry pasta or noodles | 13 | 1.5 | 71.5 | 3.2 | USDA 169736 |
| Cornflour | 0.3 | 0.1 | 90.4 | 0.9 | USDA 169698 |
| Sago (sabudana) | 0.2 | 0 | 87.8 | 0.9 | USDA 169717 |
| White bread | 7.7 | 1.7 | 50 | 2 | Indian labels |
| Brown bread | 8.6 | 2.2 | 44 | 5.5 | Indian labels |
| Bun or pav | 9.8 | 3.9 | 48.3 | 1.8 | USDA 172796 |
| Toor dal | 21.7 | 1.6 | 55.2 | 9.1 | IFCT 2017 B021 |
| Moong dal | 23.9 | 1.4 | 52.6 | 9.4 | IFCT 2017 B010 |
| Whole green moong | 22.5 | 1.1 | 46.1 | 17 | IFCT 2017 B011 |
| Masoor dal | 24.4 | 0.8 | 52.5 | 10.4 | IFCT 2017 B013 |
| Chana dal | 21.6 | 5.3 | 46.7 | 15.2 | IFCT 2017 B001 |
| Gram flour (besan) | 21.6 | 5.3 | 46.7 | 15.2 | IFCT 2017 B001 |
| Brown chana | 18.8 | 5.1 | 39.6 | 25.2 | IFCT 2017 B002 |
| White chickpeas | 20.5 | 6 | 50.8 | 12.2 | USDA 173756 |
| Urad dal | 23.1 | 1.7 | 51 | 11.9 | IFCT 2017 B003 |
| Whole black urad | 22 | 1.6 | 44 | 20.4 | IFCT 2017 B004 |
| Rajma | 19.9 | 1.8 | 48.6 | 16.6 | IFCT 2017 B020 |
| Lobia (cowpea) | 21.2 | 1.1 | 53.8 | 11.7 | IFCT 2017 B006 |
| Dried peas | 20.4 | 1.9 | 48.9 | 17 | IFCT 2017 B017 |
| Moth beans | 19.8 | 1.8 | 52.1 | 15.1 | IFCT 2017 B016 |
| Horse gram | 21.7 | 0.6 | 57.2 | 7.9 | IFCT 2017 B012 |
| Soya chunks | 52 | 0.5 | 20.5 | 13 | Indian labels |
| Tofu | 17.3 | 8.7 | 0.5 | 2.3 | USDA 172475 |
| Onion | 1.5 | 0.2 | 9.6 | 2.5 | IFCT 2017 G017 |
| Tomato | 0.8 | 0.2 | 3.2 | 1.6 | IFCT 2017 D075 |
| Potato | 1.5 | 0.2 | 14.9 | 1.7 | IFCT 2017 F006 |
| Carrot | 0.9 | 0.5 | 5.5 | 4.2 | IFCT 2017 F002 |
| French beans | 2.1 | 0.2 | 2.6 | 4.2 | IFCT 2017 D050 |
| Green peas | 7.2 | 0.1 | 11.9 | 6.3 | IFCT 2017 D061 |
| Cauliflower | 2.1 | 0.4 | 2 | 3.7 | IFCT 2017 D036 |
| Cabbage | 1.4 | 0.1 | 3.2 | 2.8 | IFCT 2017 C015 |
| Capsicum | 1.1 | 0.3 | 1.8 | 2.1 | IFCT 2017 D033 |
| Brinjal | 1.5 | 0.3 | 3.5 | 4 | IFCT 2017 D031 |
| Okra (bhindi) | 2.1 | 0.2 | 3.6 | 4.1 | IFCT 2017 D056 |
| Spinach | 2.1 | 0.6 | 2 | 2.4 | IFCT 2017 C033 |
| Methi leaves | 3.7 | 0.8 | 2.2 | 4.9 | IFCT 2017 C020 |
| Bottle gourd | 0.5 | 0.1 | 1.7 | 2.1 | IFCT 2017 D007 |
| Bitter gourd | 1.4 | 0.2 | 2.8 | 3.8 | IFCT 2017 D004 |
| Pumpkin | 0.8 | 0.2 | 4 | 2.6 | IFCT 2017 D066 |
| Ridge gourd | 0.9 | 0.1 | 1.7 | 1.8 | IFCT 2017 D068 |
| Snake gourd | 1 | 0.2 | 1.3 | 2.3 | IFCT 2017 D070 |
| Ivy gourd | 1.2 | 0.2 | 2.4 | 3.2 | IFCT 2017 D055 |
| Tinda | 1 | 0.2 | 1.9 | 2 | IFCT 2017 D073 |
| Pointed gourd | 1.4 | 0.3 | 3.5 | 2.6 | IFCT 2017 D060 |
| Drumstick | 2.6 | 0.1 | 3.8 | 6.8 | IFCT 2017 D046 |
| Colocasia (arbi) | 3.3 | 0.2 | 17.9 | 3.2 | IFCT 2017 F004 |
| Mushroom | 3.7 | 0.4 | 2 | 3.1 | IFCT 2017 J001 |
| Radish | 0.8 | 0.1 | 6.6 | 2.6 | IFCT 2017 F010 |
| Beetroot | 1.9 | 0.1 | 6.2 | 3.3 | IFCT 2017 F001 |
| Cucumber | 0.7 | 0.2 | 3.5 | 2.1 | IFCT 2017 D043 |
| Sweet potato | 1.3 | 0.3 | 23.9 | 3.9 | IFCT 2017 F014 |
| Yam | 2.6 | 0.1 | 17.5 | 4.2 | IFCT 2017 F017 |
| Tapioca root | 1 | 0.2 | 17.8 | 4.6 | IFCT 2017 F015 |
| Raw banana | 1.2 | 0.2 | 17.6 | 3.6 | IFCT 2017 D063 |
| Raw jackfruit | 2 | 0.3 | 3.5 | 7.7 | IFCT 2017 D051 |
| Mustard leaves | 3.5 | 0.5 | 2.4 | 3.9 | IFCT 2017 C026 |
| Bathua | 2.5 | 0.4 | 2.6 | 4 | IFCT 2017 C008 |
| Amaranth leaves | 3.3 | 0.7 | 2.3 | 4.4 | IFCT 2017 C002 |
| Gongura leaves | 1.9 | 1.1 | 4.1 | 4.6 | IFCT 2017 C022 |
| Lettuce | 1.5 | 0.3 | 3 | 1.8 | IFCT 2017 C025 |
| Spring onion | 2.1 | 0.3 | 3 | 5.2 | IFCT 2017 D058 |
| Baby corn | 2.7 | 1.3 | 11.7 | 6.1 | IFCT 2017 D042 |
| Broccoli | 2.8 | 0.4 | 4 | 2.6 | USDA 170379 |
| Coriander and mint | 4.1 | 0.7 | 2.2 | 5.3 | IFCT 2017 G009, G016 |
| Green chilli | 2.4 | 0.7 | 5.9 | 4.8 | IFCT 2017 G008 |
| Ginger and garlic | 4.6 | 0.5 | 15.5 | 5.3 | IFCT 2017 G014, G011 |
| Ground spices | 11.1 | 12.1 | 25.8 | 34.6 | IFCT 2017 G022-G033 |
| Lemon juice | 0.4 | 0.2 | 6.6 | 0.3 | USDA 167747 |
| Tamarind | 2.9 | 0.1 | 67.3 | 5.3 | IFCT 2017 E064 |
| Raw mango | 0.7 | 0.1 | 10.6 | 3 | IFCT 2017 D057 |
| Fresh coconut | 3.8 | 41.4 | 6.3 | 10.4 | IFCT 2017 H007 |
| Dry coconut | 7.3 | 63.3 | 8 | 15.9 | IFCT 2017 H006 |
| Coconut milk | 2.3 | 23.8 | 3.3 | 2.2 | USDA 170172 |
| Peanuts | 23.6 | 39.6 | 17.3 | 10.4 | IFCT 2017 H012 |
| Almonds | 18.4 | 58.5 | 3 | 13.1 | IFCT 2017 H001 |
| Cashews | 18.8 | 45.2 | 25.5 | 3.9 | IFCT 2017 H005 |
| Pistachios | 23.4 | 42.5 | 15.8 | 10.6 | IFCT 2017 H018 |
| Walnuts | 14.9 | 64.3 | 10.1 | 5.4 | IFCT 2017 H021 |
| Sesame | 21.7 | 43 | 10.8 | 17 | IFCT 2017 H011 |
| Sunflower seeds | 23.5 | 51.9 | 6.8 | 10.8 | IFCT 2017 H020 |
| Flax seeds | 18.6 | 35.7 | 11 | 26.2 | IFCT 2017 H014 |
| Pumpkin seeds | 30.2 | 49 | 4.7 | 6 | USDA 170556 |
| Chia seeds | 16.5 | 30.7 | 7.7 | 34.4 | USDA 170554 |
| Poppy seeds | 20.3 | 30.4 | 12.4 | 26.7 | IFCT 2017 G032 |
| Raisins | 2.8 | 0.3 | 68.8 | 4.6 | IFCT 2017 E058 |
| Dates | 1.2 | 0.4 | 68 | 6.5 | IFCT 2017 E019 |
| Dried figs | 3.3 | 0.9 | 54.1 | 9.8 | USDA 174665 |
| Dried apricots | 3.2 | 0.7 | 72.6 | 3.3 | IFCT 2017 E005 |
| Peanut butter | 26 | 49 | 19.6 | 6 | Indian labels |
| Sugar | 0 | 0 | 100 | 0 | USDA 169655 |
| Jaggery | 1.9 | 0.2 | 84.9 | 0 | IFCT 2017 I001 |
| Honey | 0.3 | 0 | 82.2 | 0.2 | USDA 169640 |
| Oil | 0 | 100 | 0 | 0 | IFCT 2017 T001-T012 |
| Ghee | 0 | 100 | 0 | 0 | IFCT 2017 T013 |
| Butter | 1 | 80 | 0 | 0 | Indian labels |
| Fresh cream | 2 | 25 | 3.5 | 0 | Indian labels |
| Mayonnaise | 1 | 74.8 | 0.6 | 0 | USDA 171009 |
| Tomato ketchup | 1.1 | 0.4 | 31 | 0.6 | Indian labels |
| Soy sauce | 8.1 | 0.6 | 4.1 | 0.8 | USDA 174277 |
| Cocoa powder | 19.6 | 13.7 | 20.9 | 37 | USDA 169593 |
| Cow milk | 3.3 | 4.5 | 4.9 | 0 | IFCT 2017 L002 |
| Buffalo milk | 3.7 | 6.6 | 8.4 | 0 | IFCT 2017 L001 |
| Toned milk | 3 | 3 | 4.8 | 0 | Indian labels |
| Curd | 4 | 3.1 | 4.4 | 0 | Indian labels |
| Paneer | 18 | 23 | 4 | 0 | Indian labels |
| Khoa | 16.3 | 20.6 | 16.5 | 0 | IFCT 2017 L004 |
| Processed cheese | 20 | 25 | 1.5 | 0 | Indian labels |
| Mozzarella | 22.2 | 22.1 | 2.4 | 0 | USDA 170845 |
| Condensed milk | 7.9 | 8.7 | 54.4 | 0 | USDA 171275 |
| Milk powder | 26.3 | 26.7 | 38.4 | 0 | USDA 170876 |
| Vanilla ice cream | 3.5 | 11 | 22.9 | 0.7 | USDA 167575 |
| Egg | 13.3 | 9.2 | 0 | 0 | IFCT 2017 M001 |
| Egg white | 10.8 | 0.1 | 0 | 0 | IFCT 2017 M002 |
| Chicken, no skin | 21.4 | 3.1 | 0 | 0 | USDA 171052 |
| Chicken breast | 22.5 | 2.6 | 0 | 0 | USDA 171077 |
| Chicken leg, no skin | 19.2 | 4.2 | 0 | 0 | USDA 173619 |
| Chicken with skin | 19.1 | 12.3 | 0 | 0 | IFCT 2017 N002-N004 |
| Country chicken | 19 | 11.7 | 0 | 0 | IFCT 2017 N007-N010 |
| Chicken liver | 21.6 | 4.1 | 0 | 0 | IFCT 2017 N005 |
| Mutton (goat) | 20.9 | 8.6 | 0 | 0 | IFCT 2017 O001-O003 |
| Goat liver | 20.3 | 4.9 | 0 | 0 | IFCT 2017 O008 |
| Goat brain | 13.8 | 8.1 | 0 | 0 | IFCT 2017 O004 |
| Goat tripe | 15.4 | 3.4 | 0 | 0 | IFCT 2017 O009 |
| Pork | 18.5 | 16.2 | 0 | 0 | IFCT 2017 O048-O050 |
| Beef | 21 | 9.6 | 0 | 0 | IFCT 2017 O025-O027 |
| Rohu | 19.7 | 2.4 | 0 | 0 | IFCT 2017 S006 |
| Catla | 17.9 | 2.1 | 0 | 0 | IFCT 2017 S002 |
| Hilsa | 21.8 | 18.5 | 0 | 0 | IFCT 2017 P017 |
| Pomfret | 19 | 5.1 | 0 | 0 | IFCT 2017 P057 |
| Mackerel | 21.5 | 1.5 | 0 | 0 | IFCT 2017 P034 |
| Sardine | 17.9 | 9 | 0 | 0 | IFCT 2017 P071 |
| Seer fish | 22.3 | 5.2 | 0 | 0 | IFCT 2017 P087 |
| Salmon | 21 | 9.9 | 0 | 0 | IFCT 2017 P068 |
| Tuna | 24.5 | 1.4 | 0 | 0 | IFCT 2017 P084 |
| Pearl spot | 19.7 | 1.4 | 0 | 0 | IFCT 2017 P026 |
| Anchovy | 19.9 | 0.8 | 0 | 0 | IFCT 2017 P003 |
| Tilapia | 18.5 | 1.1 | 0 | 0 | IFCT 2017 P083 |
| Prawns | 19.2 | 0.5 | 0 | 0 | IFCT 2017 S008 |
| Crab | 15.4 | 0.6 | 0 | 0 | IFCT 2017 Q002 |
| Squid | 17.4 | 1.1 | 0 | 0 | IFCT 2017 R007 |
| Apple | 0.3 | 0.6 | 13.1 | 2.6 | IFCT 2017 E001 |
| Banana | 1.2 | 0.3 | 23.6 | 1.9 | IFCT 2017 E012 |
| Mango | 0.6 | 0.6 | 10 | 1.8 | IFCT 2017 E036-E042 |
| Orange | 0.7 | 0.1 | 7.9 | 1.3 | IFCT 2017 E047 |
| Sweet lime | 0.8 | 0.2 | 5.2 | 2.1 | IFCT 2017 E034 |
| Papaya | 0.4 | 0.2 | 4.6 | 2.8 | IFCT 2017 E049 |
| Guava | 1.4 | 0.3 | 5.1 | 8.6 | IFCT 2017 E028 |
| Grapes | 0.8 | 0.3 | 12.6 | 1.3 | IFCT 2017 E022-E026 |
| Pomegranate | 1.3 | 0.1 | 11.6 | 2.8 | IFCT 2017 E055 |
| Watermelon | 0.6 | 0.2 | 3.9 | 0.7 | IFCT 2017 E065 |
| Muskmelon | 0.4 | 0.3 | 4.2 | 1.5 | IFCT 2017 E045 |
| Pineapple | 0.5 | 0.2 | 9.4 | 3.5 | IFCT 2017 E053 |
| Sapota (chikoo) | 0.9 | 1.3 | 13.9 | 9.6 | IFCT 2017 E060 |
| Custard apple | 1.6 | 0.7 | 20.4 | 5.1 | IFCT 2017 E016 |
| Litchi | 1 | 0.3 | 11.4 | 1.3 | IFCT 2017 E035 |
| Pear | 0.4 | 0.3 | 8.1 | 4.5 | IFCT 2017 E051 |
| Plum | 0.6 | 0.4 | 12.1 | 2.1 | IFCT 2017 E054 |
| Peach | 0.9 | 0.4 | 7.8 | 2.1 | IFCT 2017 E050 |
| Kiwi | 1.1 | 0.5 | 11.7 | 3 | USDA 168153 |
| Strawberry | 1 | 0.6 | 3.4 | 2.5 | IFCT 2017 E063 |
| Ripe jackfruit | 2.7 | 0.1 | 14 | 3.6 | IFCT 2017 E030 |
| Amla | 0.3 | 0.2 | 4.4 | 7.8 | IFCT 2017 E021 |
| Jamun | 0.8 | 0.2 | 12.3 | 3.1 | IFCT 2017 E031 |
| Avocado | 3 | 13.9 | 1.8 | 6.7 | IFCT 2017 E007 |
| Coconut water | 0.3 | 0.2 | 3.2 | 0 | IFCT 2017 K002 |
| Sugarcane juice | 0.2 | 0.4 | 13.1 | 0.6 | IFCT 2017 I002 |
| Jam | 0.3 | 0.1 | 70.5 | 0.8 | Indian labels |
| Cornflakes | 6.7 | 1 | 84.4 | 2.5 | Indian labels |
| Muesli | 11.8 | 9.5 | 62 | 8 | Indian labels |
| Malt drink powder | 11 | 2 | 79 | 0 | Indian labels |
| Whey protein | 70 | 5 | 15.5 | 0 | Indian labels |
| Protein bar | 25 | 18.9 | 36 | 8 | Indian labels |

The recipes themselves are in `index.html`, in `FOOD_SRC`: name, other names, raw grams, cooked grams, portions.
