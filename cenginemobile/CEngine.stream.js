
  var Module = typeof Module !== 'undefined' ? Module : {};

  if (!Module['expectedDataFileDownloads']) Module['expectedDataFileDownloads'] = 0;
  Module['expectedDataFileDownloads']++;
  (() => {
    // Do not attempt to redownload the virtual filesystem data when in a pthread or a Wasm Worker context.
    var isPthread = typeof ENVIRONMENT_IS_PTHREAD !== 'undefined' && ENVIRONMENT_IS_PTHREAD;
    var isWasmWorker = typeof ENVIRONMENT_IS_WASM_WORKER !== 'undefined' && ENVIRONMENT_IS_WASM_WORKER;
    if (isPthread || isWasmWorker) return;
    var isNode = globalThis.process && globalThis.process.versions && globalThis.process.versions.node && globalThis.process.type != 'renderer';
    async function loadPackage(metadata) {

      var PACKAGE_PATH = '';
      if (typeof window === 'object') {
        PACKAGE_PATH = window['encodeURIComponent'](window.location.pathname.substring(0, window.location.pathname.lastIndexOf('/')) + '/');
      } else if (typeof process === 'undefined' && typeof location !== 'undefined') {
        // web worker
        PACKAGE_PATH = encodeURIComponent(location.pathname.substring(0, location.pathname.lastIndexOf('/')) + '/');
      }
      var PACKAGE_NAME = 'C:/CEngine/Build/WebMobileGame/Site/CEngine.stream.data';
      var REMOTE_PACKAGE_BASE = 'CEngine.stream.data';
      var REMOTE_PACKAGE_NAME = Module['locateFile'] ? Module['locateFile'](REMOTE_PACKAGE_BASE, '') : REMOTE_PACKAGE_BASE;
      var REMOTE_PACKAGE_SIZE = metadata['remote_package_size'];

      async function fetchRemotePackage(packageName, packageSize) {
        if (isNode) {
          var contents = require('fs').readFileSync(packageName);
          return new Uint8Array(contents).buffer;
        }
        if (!Module['dataFileDownloads']) Module['dataFileDownloads'] = {};
        try {
          var response = await fetch(packageName);
        } catch (e) {
          throw new Error(`Network Error: ${packageName}`, {e});
        }
        if (!response.ok) {
          throw new Error(`${response.status}: ${response.url}`);
        }

        const chunks = [];
        const headers = response.headers;
        const total = Number(headers.get('Content-Length') || packageSize);
        let loaded = 0;

        Module['setStatus'] && Module['setStatus']('Downloading data...');
        const reader = response.body.getReader();

        while (1) {
          var {done, value} = await reader.read();
          if (done) break;
          chunks.push(value);
          loaded += value.length;
          Module['dataFileDownloads'][packageName] = {loaded, total};

          let totalLoaded = 0;
          let totalSize = 0;

          for (const download of Object.values(Module['dataFileDownloads'])) {
            totalLoaded += download.loaded;
            totalSize += download.total;
          }

          Module['setStatus'] && Module['setStatus'](`Downloading data... (${totalLoaded}/${totalSize})`);
        }

        const packageData = new Uint8Array(chunks.map((c) => c.length).reduce((a, b) => a + b, 0));
        let offset = 0;
        for (const chunk of chunks) {
          packageData.set(chunk, offset);
          offset += chunk.length;
        }
        return packageData.buffer;
      }

      var fetchPromise;
      var fetched = Module['getPreloadedPackage'] && Module['getPreloadedPackage'](REMOTE_PACKAGE_NAME, REMOTE_PACKAGE_SIZE);

      if (!fetched) {
        // Note that we don't use await here because we want to execute the
        // the rest of this function immediately.
        fetchPromise = fetchRemotePackage(REMOTE_PACKAGE_NAME, REMOTE_PACKAGE_SIZE);
      }

    async function runWithFS(Module) {

      function assert(check, msg) {
        if (!check) throw new Error(msg);
      }
Module['FS_createPath']("/", "Assets", true, true);
Module['FS_createPath']("/Assets", "Foliage", true, true);
Module['FS_createPath']("/Assets/Foliage", "CosmoTree", true, true);
Module['FS_createPath']("/Assets/Foliage", "Plants", true, true);
Module['FS_createPath']("/Assets/Foliage/Plants", "Textures", true, true);
Module['FS_createPath']("/Assets/Foliage", "Textures", true, true);

      async function processPackageData(arrayBuffer) {
        assert(arrayBuffer, 'Loading data file failed.');
        assert(arrayBuffer.constructor.name === ArrayBuffer.name, 'bad input to processPackageData ' + arrayBuffer.constructor.name);
        var byteArray = new Uint8Array(arrayBuffer);
        var curr;
        // Reuse the bytearray from the XHR as the source for file reads.
          for (var file of metadata['files']) {
            var name = file['filename'];
            var data = byteArray.subarray(file['start'], file['end']);
            // canOwn this data in the filesystem, it is a slice into the heap that will never change
        Module['FS_createDataFile'](name, null, data, true, true, true);
          }
          Module['removeRunDependency']('datafile_C:/CEngine/Build/WebMobileGame/Site/CEngine.stream.data');
      }
      Module['addRunDependency']('datafile_C:/CEngine/Build/WebMobileGame/Site/CEngine.stream.data');

      if (!Module['preloadResults']) Module['preloadResults'] = {};

      Module['preloadResults'][PACKAGE_NAME] = {fromCache: false};
      if (!fetched) {
        fetched = await fetchPromise;
      }
      await processPackageData(fetched);

    }
    // Detect whether the module JS file has already been loaded.
    if (Module['FS_createPath']) {
      runWithFS(Module);
    } else {
      if (!Module['preRun']) Module['preRun'] = [];
      Module['preRun'].push(runWithFS); // FS is not initialized yet, wait for it
    }

    }
    loadPackage({"files": [{"filename": "/Assets/Foliage/CosmoTree/Bark014_1K-PNG_AmbientOcclusion.png", "start": 0, "end": 171586}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_1K-PNG_Color.png", "start": 171586, "end": 720407}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_1K-PNG_Displacement.png", "start": 720407, "end": 1141539}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_1K-PNG_NormalGL.png", "start": 1141539, "end": 1603877}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_1K-PNG_Roughness.png", "start": 1603877, "end": 1794527}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_Albedo.png", "start": 1794527, "end": 1931079}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_Normal.png", "start": 1931079, "end": 2037402}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_RoughnessSmall.png", "start": 2037402, "end": 2048926}, {"filename": "/Assets/Foliage/CosmoTree/LICENSE.md", "start": 2048926, "end": 2049996}, {"filename": "/Assets/Foliage/CosmoTree/PineBark_Albedo.png", "start": 2049996, "end": 2172360}, {"filename": "/Assets/Foliage/CosmoTree/PineBark_Normal.png", "start": 2172360, "end": 2311035}, {"filename": "/Assets/Foliage/CosmoTree/PineBark_RoughnessSmall.png", "start": 2311035, "end": 2318901}, {"filename": "/Assets/Foliage/CosmoTree/WoodRings.png", "start": 2318901, "end": 2342199}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_01.png", "start": 2342199, "end": 2370033}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_02.png", "start": 2370033, "end": 2385219}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_03.png", "start": 2385219, "end": 2403051}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_04.png", "start": 2403051, "end": 2436929}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_05.png", "start": 2436929, "end": 2462722}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_06.png", "start": 2462722, "end": 2490784}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_07.png", "start": 2490784, "end": 2515721}, {"filename": "/Assets/Foliage/CosmoTree/pine_bark_diff_1k.jpg", "start": 2515721, "end": 2595842}, {"filename": "/Assets/Foliage/CosmoTree/pine_bark_disp_1k.png", "start": 2595842, "end": 3038260}, {"filename": "/Assets/Foliage/Plants/Columbine.basis", "start": 3038260, "end": 3387946}, {"filename": "/Assets/Foliage/Plants/Textures/Columbine.png", "start": 3387946, "end": 3485044}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_bark01.png", "start": 3485044, "end": 3634515}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_bark01_n.png", "start": 3634515, "end": 3830306}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_fern_green_02.png", "start": 3830306, "end": 4099972}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_fern_green_02_n.png", "start": 4099972, "end": 4164336}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_leaves_castor_01.png", "start": 4164336, "end": 4431257}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_leaves_castor_01_N.png", "start": 4431257, "end": 4515516}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_mountain_flower_red.png", "start": 4515516, "end": 4674099}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_mountain_flower_red_n.png", "start": 4674099, "end": 4743875}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_weed_green_01.png", "start": 4743875, "end": 4936313}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_weed_green_01_n.png", "start": 4936313, "end": 4982896}, {"filename": "/Assets/Foliage/Plants/columbinebush.abm", "start": 4982896, "end": 5008959}, {"filename": "/Assets/Foliage/Plants/columbinebush.bdc", "start": 5008959, "end": 5009029}, {"filename": "/Assets/Foliage/Plants/columbinebush.bin", "start": 5009029, "end": 5032329}, {"filename": "/Assets/Foliage/Plants/columbinebush.gltf", "start": 5032329, "end": 5034576}, {"filename": "/Assets/Foliage/Plants/s3dplants_bark01.basis", "start": 5034576, "end": 5122182}, {"filename": "/Assets/Foliage/Plants/s3dplants_bark01_n.basis", "start": 5122182, "end": 5209788}, {"filename": "/Assets/Foliage/Plants/s3dplants_fern_green_02.basis", "start": 5209788, "end": 5559474}, {"filename": "/Assets/Foliage/Plants/s3dplants_fern_green_02_n.basis", "start": 5559474, "end": 5646993}, {"filename": "/Assets/Foliage/Plants/s3dplants_leaves_castor_01.basis", "start": 5646993, "end": 5996679}, {"filename": "/Assets/Foliage/Plants/s3dplants_leaves_castor_01_N.basis", "start": 5996679, "end": 6084198}, {"filename": "/Assets/Foliage/Plants/s3dplants_mountain_flower_red.basis", "start": 6084198, "end": 6433884}, {"filename": "/Assets/Foliage/Plants/s3dplants_mountain_flower_red_n.basis", "start": 6433884, "end": 6521403}, {"filename": "/Assets/Foliage/Plants/s3dplants_mountainflower01red.abm", "start": 6521403, "end": 6532542}, {"filename": "/Assets/Foliage/Plants/s3dplants_mountainflower01red.bdc", "start": 6532542, "end": 6532709}, {"filename": "/Assets/Foliage/Plants/s3dplants_mountainflower01red.bin", "start": 6532709, "end": 6540337}, {"filename": "/Assets/Foliage/Plants/s3dplants_mountainflower01red.gltf", "start": 6540337, "end": 6542826}, {"filename": "/Assets/Foliage/Plants/s3dplants_pineshrub03.abm", "start": 6542826, "end": 6651073}, {"filename": "/Assets/Foliage/Plants/s3dplants_pineshrub03.bdc", "start": 6651073, "end": 6651360}, {"filename": "/Assets/Foliage/Plants/s3dplants_pineshrub03.bin", "start": 6651360, "end": 6734108}, {"filename": "/Assets/Foliage/Plants/s3dplants_pineshrub03.gltf", "start": 6734108, "end": 6738636}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern01.abm", "start": 6738636, "end": 6764547}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern01.bdc", "start": 6764547, "end": 6764702}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern01.bin", "start": 6764702, "end": 6782994}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern01.gltf", "start": 6782994, "end": 6785480}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern06.abm", "start": 6785480, "end": 6799327}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern06.bdc", "start": 6799327, "end": 6799482}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern06.bin", "start": 6799482, "end": 6808834}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern06.gltf", "start": 6808834, "end": 6811320}, {"filename": "/Assets/Foliage/Plants/s3dplants_weed_green_01.basis", "start": 6811320, "end": 7161006}, {"filename": "/Assets/Foliage/Plants/s3dplants_weed_green_01_n.basis", "start": 7161006, "end": 7248525}, {"filename": "/Assets/Foliage/Textures/Driftwood_Albedo.png", "start": 7248525, "end": 7571675}, {"filename": "/Assets/Foliage/Textures/Driftwood_Normal.png", "start": 7571675, "end": 8021192}, {"filename": "/Assets/Foliage/Textures/RockBasalt_Albedo.png", "start": 8021192, "end": 8320835}, {"filename": "/Assets/Foliage/Textures/RockBasalt_MR.png", "start": 8320835, "end": 8541352}, {"filename": "/Assets/Foliage/Textures/RockBasalt_Normal.png", "start": 8541352, "end": 9039271}, {"filename": "/Assets/Foliage/Textures/RockGranite_Albedo.png", "start": 9039271, "end": 9365468}, {"filename": "/Assets/Foliage/Textures/RockGranite_MR.png", "start": 9365468, "end": 9493181}, {"filename": "/Assets/Foliage/Textures/RockGranite_Normal.png", "start": 9493181, "end": 9986752}, {"filename": "/Assets/Foliage/Textures/RockSandstone_Albedo.png", "start": 9986752, "end": 10276779}, {"filename": "/Assets/Foliage/Textures/RockSandstone_MR.png", "start": 10276779, "end": 10335239}, {"filename": "/Assets/Foliage/Textures/RockSandstone_Normal.png", "start": 10335239, "end": 10732673}, {"filename": "/Assets/Foliage/web_stream.ready", "start": 10732673, "end": 10732683}], "remote_package_size": 10732683});

  })();
