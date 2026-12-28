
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
    loadPackage({"files": [{"filename": "/Assets/Foliage/CosmoTree/Bark002_Albedo.png", "start": 0, "end": 135618}, {"filename": "/Assets/Foliage/CosmoTree/Bark002_Normal.png", "start": 135618, "end": 301723}, {"filename": "/Assets/Foliage/CosmoTree/Bark002_RoughnessSmall.png", "start": 301723, "end": 312431}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_1K-PNG_AmbientOcclusion.png", "start": 312431, "end": 484017}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_1K-PNG_Color.png", "start": 484017, "end": 1032838}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_1K-PNG_Displacement.png", "start": 1032838, "end": 1453970}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_1K-PNG_NormalGL.png", "start": 1453970, "end": 1916308}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_1K-PNG_Roughness.png", "start": 1916308, "end": 2106958}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_Albedo.png", "start": 2106958, "end": 2243510}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_Normal.png", "start": 2243510, "end": 2349833}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_RoughnessSmall.png", "start": 2349833, "end": 2361357}, {"filename": "/Assets/Foliage/CosmoTree/LICENSE.md", "start": 2361357, "end": 2362427}, {"filename": "/Assets/Foliage/CosmoTree/PineBark_Albedo.png", "start": 2362427, "end": 2484791}, {"filename": "/Assets/Foliage/CosmoTree/PineBark_Normal.png", "start": 2484791, "end": 2623466}, {"filename": "/Assets/Foliage/CosmoTree/PineBark_RoughnessSmall.png", "start": 2623466, "end": 2631332}, {"filename": "/Assets/Foliage/CosmoTree/WoodRings.png", "start": 2631332, "end": 2654630}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_01.png", "start": 2654630, "end": 2682464}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_02.png", "start": 2682464, "end": 2697650}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_03.png", "start": 2697650, "end": 2715482}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_04.png", "start": 2715482, "end": 2749360}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_05.png", "start": 2749360, "end": 2775153}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_06.png", "start": 2775153, "end": 2803215}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_07.png", "start": 2803215, "end": 2828152}, {"filename": "/Assets/Foliage/CosmoTree/pine_bark_diff_1k.jpg", "start": 2828152, "end": 2908273}, {"filename": "/Assets/Foliage/CosmoTree/pine_bark_disp_1k.png", "start": 2908273, "end": 3350691}, {"filename": "/Assets/Foliage/Plants/Columbine.m.basis", "start": 3350691, "end": 3454614}, {"filename": "/Assets/Foliage/Plants/Textures/Columbine.png", "start": 3454614, "end": 3551712}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_bark01.png", "start": 3551712, "end": 3701183}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_bark01_n.png", "start": 3701183, "end": 3896974}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_fern_green_02.png", "start": 3896974, "end": 4166640}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_fern_green_02_n.png", "start": 4166640, "end": 4231004}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_leaves_castor_01.png", "start": 4231004, "end": 4497925}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_leaves_castor_01_N.png", "start": 4497925, "end": 4582184}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_mountain_flower_red.png", "start": 4582184, "end": 4740767}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_mountain_flower_red_n.png", "start": 4740767, "end": 4810543}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_weed_green_01.png", "start": 4810543, "end": 5002981}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_weed_green_01_n.png", "start": 5002981, "end": 5049564}, {"filename": "/Assets/Foliage/Plants/columbinebush.abm", "start": 5049564, "end": 5075627}, {"filename": "/Assets/Foliage/Plants/columbinebush.bdc", "start": 5075627, "end": 5075697}, {"filename": "/Assets/Foliage/Plants/license.txt", "start": 5075697, "end": 5075937}, {"filename": "/Assets/Foliage/Plants/s3dplants_bark01.m.basis", "start": 5075937, "end": 5147772}, {"filename": "/Assets/Foliage/Plants/s3dplants_bark01_n.m.basis", "start": 5147772, "end": 5216169}, {"filename": "/Assets/Foliage/Plants/s3dplants_fern_green_02.m.basis", "start": 5216169, "end": 5317801}, {"filename": "/Assets/Foliage/Plants/s3dplants_fern_green_02_n.m.basis", "start": 5317801, "end": 5365155}, {"filename": "/Assets/Foliage/Plants/s3dplants_leaves_castor_01.m.basis", "start": 5365155, "end": 5485164}, {"filename": "/Assets/Foliage/Plants/s3dplants_leaves_castor_01_N.m.basis", "start": 5485164, "end": 5535849}, {"filename": "/Assets/Foliage/Plants/s3dplants_mountain_flower_red.m.basis", "start": 5535849, "end": 5607272}, {"filename": "/Assets/Foliage/Plants/s3dplants_mountain_flower_red_n.m.basis", "start": 5607272, "end": 5668949}, {"filename": "/Assets/Foliage/Plants/s3dplants_mountainflower01red.abm", "start": 5668949, "end": 5680088}, {"filename": "/Assets/Foliage/Plants/s3dplants_mountainflower01red.bdc", "start": 5680088, "end": 5680255}, {"filename": "/Assets/Foliage/Plants/s3dplants_pineshrub03.abm", "start": 5680255, "end": 5788502}, {"filename": "/Assets/Foliage/Plants/s3dplants_pineshrub03.bdc", "start": 5788502, "end": 5788789}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern01.abm", "start": 5788789, "end": 5814700}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern01.bdc", "start": 5814700, "end": 5814855}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern06.abm", "start": 5814855, "end": 5828702}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern06.bdc", "start": 5828702, "end": 5828857}, {"filename": "/Assets/Foliage/Plants/s3dplants_weed_green_01.m.basis", "start": 5828857, "end": 5920708}, {"filename": "/Assets/Foliage/Plants/s3dplants_weed_green_01_n.m.basis", "start": 5920708, "end": 5964060}, {"filename": "/Assets/Foliage/Textures/Cactus_Albedo.png", "start": 5964060, "end": 6041088}, {"filename": "/Assets/Foliage/Textures/Cactus_Normal.png", "start": 6041088, "end": 6187174}, {"filename": "/Assets/Foliage/Textures/Cactus_Roughness.png", "start": 6187174, "end": 6214502}, {"filename": "/Assets/Foliage/Textures/Driftwood_Albedo.png", "start": 6214502, "end": 6613285}, {"filename": "/Assets/Foliage/Textures/Driftwood_Normal.png", "start": 6613285, "end": 7062802}, {"filename": "/Assets/Foliage/Textures/OreCopper_Albedo.png", "start": 7062802, "end": 7450814}, {"filename": "/Assets/Foliage/Textures/OreCopper_MR.png", "start": 7450814, "end": 7689527}, {"filename": "/Assets/Foliage/Textures/OreIron_Albedo.png", "start": 7689527, "end": 8024588}, {"filename": "/Assets/Foliage/Textures/OreIron_MR.png", "start": 8024588, "end": 8229941}, {"filename": "/Assets/Foliage/Textures/OreTin_Albedo.png", "start": 8229941, "end": 8636480}, {"filename": "/Assets/Foliage/Textures/OreTin_MR.png", "start": 8636480, "end": 8880769}, {"filename": "/Assets/Foliage/Textures/RockBasalt_Albedo.png", "start": 8880769, "end": 9180412}, {"filename": "/Assets/Foliage/Textures/RockBasalt_MR.png", "start": 9180412, "end": 9400929}, {"filename": "/Assets/Foliage/Textures/RockBasalt_Normal.png", "start": 9400929, "end": 9898848}, {"filename": "/Assets/Foliage/Textures/RockGranite_Albedo.png", "start": 9898848, "end": 10225045}, {"filename": "/Assets/Foliage/Textures/RockGranite_MR.png", "start": 10225045, "end": 10352758}, {"filename": "/Assets/Foliage/Textures/RockGranite_Normal.png", "start": 10352758, "end": 10846329}, {"filename": "/Assets/Foliage/Textures/RockSandstone_Albedo.png", "start": 10846329, "end": 11136356}, {"filename": "/Assets/Foliage/Textures/RockSandstone_MR.png", "start": 11136356, "end": 11194816}, {"filename": "/Assets/Foliage/Textures/RockSandstone_Normal.png", "start": 11194816, "end": 11592250}, {"filename": "/Assets/Foliage/web_stream.ready", "start": 11592250, "end": 11592260}], "remote_package_size": 11592260});

  })();
