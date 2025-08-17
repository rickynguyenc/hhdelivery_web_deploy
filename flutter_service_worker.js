'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "a2bae415e2e1677ed127f18fc516a4ad",
"assets/AssetManifest.bin.json": "52251d04320f017eee342abe4a39bf48",
"assets/AssetManifest.json": "14fed2f7ea4de8096da5535404b9e237",
"assets/assets/fonts/Inter-Black.ttf": "118c5868c7cc1370fcf5a1fc2f569883",
"assets/assets/fonts/Inter-Bold.ttf": "ba74cc325d5f67d0efbeda51616352db",
"assets/assets/fonts/Inter-ExtraBold.ttf": "72ac147c98056996b2a31e95a56d6e66",
"assets/assets/fonts/Inter-ExtraLight.ttf": "7a177fa21fece72dfaa5639d8f1c114a",
"assets/assets/fonts/Inter-Light.ttf": "a3fe4e0f9fdf3119c62a34b1937640dd",
"assets/assets/fonts/Inter-Medium.ttf": "cad1054327a25f42f2447d1829596bfe",
"assets/assets/fonts/Inter-Regular.ttf": "ea5879884a95551632e9eb1bba5b2128",
"assets/assets/fonts/Inter-SemiBold.ttf": "465266b2b986e33ef7e395f4df87b300",
"assets/assets/fonts/Inter-Thin.ttf": "4558ff85abeab91af24c86aab81509a7",
"assets/assets/icons/bag-2.svg": "2ec3b82a244f6aa21036f783f90fab1c",
"assets/assets/icons/bag-cart.svg": "4523adeaf2f4b94d7362311da9855bc3",
"assets/assets/icons/card-tick.svg": "fb712c4f59a3847291d4392518acc6c5",
"assets/assets/icons/frame.svg": "d979fb8b765450ac74c3142e3a825208",
"assets/assets/icons/heart.svg": "95e4847d337837dffef82f0917da127c",
"assets/assets/icons/home-bold.svg": "5f6282501d3f8eedc663954fea0e6c13",
"assets/assets/icons/home.svg": "9d26eb963a329be75a264178ab150e2a",
"assets/assets/icons/horizontal-container.svg": "b9bf9873ae4977dc4f293416af63a45f",
"assets/assets/icons/like.svg": "89a22c5cd49facb2a6f78bd17101e358",
"assets/assets/icons/message-text.svg": "d57b27182fa46c40a6ef318bc77e5d2d",
"assets/assets/icons/notification-status.svg": "b280b4f7177fc090477c11e998445654",
"assets/assets/icons/notification-status_bold.svg": "8900a883c82cbf653b5a977c0059c947",
"assets/assets/icons/profile.svg": "39692173d346d5e97355514fb8a86205",
"assets/assets/icons/profile_notoutline.svg": "7fb94de1517f7cc8aac5d5d2c83ab029",
"assets/assets/icons/quote-up.svg": "5f3eb3521d609271cfefd5f7ac770944",
"assets/assets/icons/search-normal.svg": "0ea1a4965ff6209230e896fd1b0cae7e",
"assets/assets/icons/setting-2.svg": "1141363fef5121fdc65f8d7ae5a9e627",
"assets/assets/icons/shopping-cart.svg": "cdc9c95998aa9bd4f8a473acb4c867bb",
"assets/assets/icons/u_history.svg": "d1a307eaa5cf9c3d5ecff82659fffa9b",
"assets/assets/icons/wallet-add.svg": "4ee112d11330812b89382a77d9b568bb",
"assets/assets/images/apple.png": "d5c4a35e203c18ce5aaaac6cf3803bb0",
"assets/assets/images/banner_home.png": "051672c0191f4e1e0fe0a99ee1090a98",
"assets/assets/images/banner_login.png": "5bf04157f64ae9953de0846d43ef80d1",
"assets/assets/images/category_1.png": "def03c50413f5b82667e92876f40a605",
"assets/assets/images/category_2.png": "daa9dbf67c2d889f4c9f34a6ae852c3f",
"assets/assets/images/category_3.png": "eb0fbd1e80419eceac154d701c759849",
"assets/assets/images/category_4.png": "726299197498ab8ec2dfcfc92d51f748",
"assets/assets/images/deniz-codes-sc.png": "e437e96271a927a3a688883486ae161c",
"assets/assets/images/deniz-codes-sc1.png": "e6de6ac9056b79d514815bb85d9716d5",
"assets/assets/images/facebook.png": "c2465db7d65c3d7d3f45ecc16fb23e86",
"assets/assets/images/google.png": "b51f402c09863cffe6597aee5afbf609",
"assets/assets/images/intro_app.png": "e84a39f4d493206afdb6aaaad39fdb8b",
"assets/assets/images/intro_app1.png": "764027e4aa983ff6e0bf19a70344afea",
"assets/assets/images/intro_app2.png": "bc44dacee6beeefd01797130d95f18e3",
"assets/assets/images/launcher_icon.png": "c2f134ec1e07d8f908c391e104a4123e",
"assets/assets/images/logo.png": "61402b862096623e3d45c8fff49a056c",
"assets/assets/images/no_data.png": "e5a9b3c4dd3ac165853fa94237c471a6",
"assets/assets/images/score_star.png": "e519445102e351bc19f2d47b5e48d774",
"assets/assets/images/splash.png": "04cf9688e71ff6d7fac5bfbdcaf612c7",
"assets/assets/images/voucher_1.png": "0ec58cf77146cc5b01be9f1252a86bae",
"assets/FontManifest.json": "9d0cb1174597e84fff8564fd13d8f53b",
"assets/fonts/MaterialIcons-Regular.otf": "654f4260881fdb9c91e631192828d13f",
"assets/NOTICES": "1cac64a99f857a7836abc8d93f7ed54b",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "89ed8f4e49bcdfc0b5bfc9b24591e347",
"assets/packages/syncfusion_flutter_datagrid/assets/font/FilterIcon.ttf": "c17d858d09fb1c596ef0adbf08872086",
"assets/packages/syncfusion_flutter_datagrid/assets/font/UnsortIcon.ttf": "6d8ab59254a120b76bf53f167e809470",
"assets/packages/syncfusion_flutter_pdfviewer/assets/fonts/RobotoMono-Regular.ttf": "5b04fdfec4c8c36e8ca574e40b7148bb",
"assets/packages/syncfusion_flutter_pdfviewer/assets/highlight.png": "7384946432b51b56b0990dca1a735169",
"assets/packages/syncfusion_flutter_pdfviewer/assets/squiggly.png": "c9602bfd4aa99590ca66ce212099885f",
"assets/packages/syncfusion_flutter_pdfviewer/assets/strikethrough.png": "cb39da11cd936bd01d1c5a911e429799",
"assets/packages/syncfusion_flutter_pdfviewer/assets/underline.png": "c94a4441e753e4744e2857f0c4359bf0",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "738255d00768497e86aa4ca510cce1e1",
"canvaskit/canvaskit.js.symbols": "74a84c23f5ada42fe063514c587968c6",
"canvaskit/canvaskit.wasm": "9251bb81ae8464c4df3b072f84aa969b",
"canvaskit/chromium/canvaskit.js": "901bb9e28fac643b7da75ecfd3339f3f",
"canvaskit/chromium/canvaskit.js.symbols": "ee7e331f7f5bbf5ec937737542112372",
"canvaskit/chromium/canvaskit.wasm": "399e2344480862e2dfa26f12fa5891d7",
"canvaskit/skwasm.js": "5d4f9263ec93efeb022bb14a3881d240",
"canvaskit/skwasm.js.symbols": "c3c05bd50bdf59da8626bbe446ce65a3",
"canvaskit/skwasm.wasm": "4051bfc27ba29bf420d17aa0c3a98bce",
"canvaskit/skwasm.worker.js": "bfb704a6c714a75da9ef320991e88b03",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "383e55f7f3cce5be08fcf1f3881f585c",
"flutter_bootstrap.js": "3b6227200dff5f5b591197277ce38a1a",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"index.html": "3b363d4b57caae3b6770e52de49ad4d0",
"/": "3b363d4b57caae3b6770e52de49ad4d0",
"main.dart.js": "421a99424b1822710e690a52c7d68672",
"manifest.json": "37026df7a4a1c176816c5f10f696fc0c",
"splash/img/light-background.png": "04cf9688e71ff6d7fac5bfbdcaf612c7",
"splash/splash.js": "d6c41ac4d1fdd6c1bbe210f325a84ad4",
"splash/style.css": "c9212ca373399b78bbb21570949964c0",
"version.json": "73d12643bfcc1f3cb24faf51af5ea0ae"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
