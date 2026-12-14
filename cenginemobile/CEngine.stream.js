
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
      var PACKAGE_NAME = 'C:/CEngine/Build/WebMobile/Site/CEngine.stream.data';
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
Module['FS_createPath']("/Assets/Foliage", "Bark", true, true);
Module['FS_createPath']("/Assets/Foliage/Bark", "Textures", true, true);
Module['FS_createPath']("/Assets/Foliage", "CosmoTree", true, true);
Module['FS_createPath']("/Assets/Foliage", "Plants", true, true);
Module['FS_createPath']("/Assets/Foliage/Plants", "Textures", true, true);
Module['FS_createPath']("/Assets/Foliage", "Rocks", true, true);
Module['FS_createPath']("/Assets/Foliage/Rocks", "Rocks011", true, true);
Module['FS_createPath']("/Assets/Foliage/Rocks", "Rocks016", true, true);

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
          Module['removeRunDependency']('datafile_C:/CEngine/Build/WebMobile/Site/CEngine.stream.data');
      }
      Module['addRunDependency']('datafile_C:/CEngine/Build/WebMobile/Site/CEngine.stream.data');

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
    loadPackage({"files": [{"filename": "/Assets/Foliage/Bark/Textures/s3dtrees_coastdriftwood02.png", "start": 0, "end": 1793378}, {"filename": "/Assets/Foliage/Bark/Textures/s3dtrees_coastdriftwood02_n.png", "start": 1793378, "end": 3642159}, {"filename": "/Assets/Foliage/Bark/Textures/s3dtrees_treepineforestlog02blank.png", "start": 3642159, "end": 11708859}, {"filename": "/Assets/Foliage/Bark/Textures/s3dtrees_treepineforestlog02blank_n.png", "start": 11708859, "end": 13748245}, {"filename": "/Assets/Foliage/Bark/s3dtrees_coastdriftwood02.gltf", "start": 13748245, "end": 13750698}, {"filename": "/Assets/Foliage/Bark/s3dtrees_coastdriftwood03.bin", "start": 13750698, "end": 13797026}, {"filename": "/Assets/Foliage/Bark/s3dtrees_treepineforestlog02blank.abm", "start": 13797026, "end": 13919917}, {"filename": "/Assets/Foliage/Bark/s3dtrees_treepineforestlog02blank.basis", "start": 13919917, "end": 19512529}, {"filename": "/Assets/Foliage/Bark/s3dtrees_treepineforestlog02blank.bdc", "start": 19512529, "end": 19512700}, {"filename": "/Assets/Foliage/Bark/s3dtrees_treepineforestlog02blank.bin", "start": 19512700, "end": 19585672}, {"filename": "/Assets/Foliage/Bark/s3dtrees_treepineforestlog02blank.gltf", "start": 19585672, "end": 19588172}, {"filename": "/Assets/Foliage/Bark/s3dtrees_treepineforestlog02blank_n.basis", "start": 19588172, "end": 20986457}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_1K-PNG_AmbientOcclusion.png", "start": 20986457, "end": 21158043}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_1K-PNG_Color.png", "start": 21158043, "end": 21706864}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_1K-PNG_Displacement.png", "start": 21706864, "end": 22127996}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_1K-PNG_NormalGL.png", "start": 22127996, "end": 22590334}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_1K-PNG_Roughness.png", "start": 22590334, "end": 22780984}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_Albedo.png", "start": 22780984, "end": 22917536}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_Normal.png", "start": 22917536, "end": 23023859}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_RoughnessSmall.png", "start": 23023859, "end": 23035383}, {"filename": "/Assets/Foliage/CosmoTree/LICENSE.md", "start": 23035383, "end": 23036453}, {"filename": "/Assets/Foliage/CosmoTree/PineBark_Albedo.png", "start": 23036453, "end": 23158817}, {"filename": "/Assets/Foliage/CosmoTree/PineBark_Normal.png", "start": 23158817, "end": 23297492}, {"filename": "/Assets/Foliage/CosmoTree/PineBark_RoughnessSmall.png", "start": 23297492, "end": 23305358}, {"filename": "/Assets/Foliage/CosmoTree/WoodRings.png", "start": 23305358, "end": 23328656}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_01.png", "start": 23328656, "end": 23356490}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_02.png", "start": 23356490, "end": 23371676}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_03.png", "start": 23371676, "end": 23389508}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_04.png", "start": 23389508, "end": 23423386}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_05.png", "start": 23423386, "end": 23449179}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_06.png", "start": 23449179, "end": 23477241}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_07.png", "start": 23477241, "end": 23502178}, {"filename": "/Assets/Foliage/CosmoTree/pine_bark_diff_1k.jpg", "start": 23502178, "end": 23582299}, {"filename": "/Assets/Foliage/CosmoTree/pine_bark_disp_1k.png", "start": 23582299, "end": 24024717}, {"filename": "/Assets/Foliage/Plants/Columbine.basis", "start": 24024717, "end": 25423002}, {"filename": "/Assets/Foliage/Plants/Textures/Columbine.png", "start": 25423002, "end": 25719465}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_bark01.png", "start": 25719465, "end": 26332974}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_bark01_n.png", "start": 26332974, "end": 27185508}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_fern_green_02.png", "start": 27185508, "end": 28039399}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_fern_green_02_n.png", "start": 28039399, "end": 28251087}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_leaves_castor_01.png", "start": 28251087, "end": 29190588}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_leaves_castor_01_N.png", "start": 29190588, "end": 29501202}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_mountain_flower_red.png", "start": 29501202, "end": 30019473}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_mountain_flower_red_n.png", "start": 30019473, "end": 30250025}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_weed_green_01.png", "start": 30250025, "end": 30959949}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_weed_green_01_n.png", "start": 30959949, "end": 31123369}, {"filename": "/Assets/Foliage/Plants/columbinebush.abm", "start": 31123369, "end": 31149432}, {"filename": "/Assets/Foliage/Plants/columbinebush.bdc", "start": 31149432, "end": 31149502}, {"filename": "/Assets/Foliage/Plants/columbinebush.bin", "start": 31149502, "end": 31172802}, {"filename": "/Assets/Foliage/Plants/columbinebush.gltf", "start": 31172802, "end": 31175049}, {"filename": "/Assets/Foliage/Plants/s3dplants_bark01.basis", "start": 31175049, "end": 31524822}, {"filename": "/Assets/Foliage/Plants/s3dplants_bark01_n.basis", "start": 31524822, "end": 31874595}, {"filename": "/Assets/Foliage/Plants/s3dplants_fern_green_02.basis", "start": 31874595, "end": 33272880}, {"filename": "/Assets/Foliage/Plants/s3dplants_fern_green_02_n.basis", "start": 33272880, "end": 33622566}, {"filename": "/Assets/Foliage/Plants/s3dplants_leaves_castor_01.basis", "start": 33622566, "end": 35020851}, {"filename": "/Assets/Foliage/Plants/s3dplants_leaves_castor_01_N.basis", "start": 35020851, "end": 35370537}, {"filename": "/Assets/Foliage/Plants/s3dplants_mountain_flower_red.basis", "start": 35370537, "end": 36768822}, {"filename": "/Assets/Foliage/Plants/s3dplants_mountain_flower_red_n.basis", "start": 36768822, "end": 37118508}, {"filename": "/Assets/Foliage/Plants/s3dplants_mountainflower01red.abm", "start": 37118508, "end": 37129647}, {"filename": "/Assets/Foliage/Plants/s3dplants_mountainflower01red.bdc", "start": 37129647, "end": 37129814}, {"filename": "/Assets/Foliage/Plants/s3dplants_mountainflower01red.bin", "start": 37129814, "end": 37137442}, {"filename": "/Assets/Foliage/Plants/s3dplants_mountainflower01red.gltf", "start": 37137442, "end": 37139931}, {"filename": "/Assets/Foliage/Plants/s3dplants_pineshrub03.abm", "start": 37139931, "end": 37248178}, {"filename": "/Assets/Foliage/Plants/s3dplants_pineshrub03.bdc", "start": 37248178, "end": 37248465}, {"filename": "/Assets/Foliage/Plants/s3dplants_pineshrub03.bin", "start": 37248465, "end": 37331213}, {"filename": "/Assets/Foliage/Plants/s3dplants_pineshrub03.gltf", "start": 37331213, "end": 37335741}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern01.abm", "start": 37335741, "end": 37361652}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern01.bdc", "start": 37361652, "end": 37361807}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern01.bin", "start": 37361807, "end": 37380099}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern01.gltf", "start": 37380099, "end": 37382585}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern06.abm", "start": 37382585, "end": 37396432}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern06.bdc", "start": 37396432, "end": 37396587}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern06.bin", "start": 37396587, "end": 37405939}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern06.gltf", "start": 37405939, "end": 37408425}, {"filename": "/Assets/Foliage/Plants/s3dplants_weed_green_01.basis", "start": 37408425, "end": 38806710}, {"filename": "/Assets/Foliage/Plants/s3dplants_weed_green_01_n.basis", "start": 38806710, "end": 39156396}, {"filename": "/Assets/Foliage/Rocks/RockBasalt_Albedo.png", "start": 39156396, "end": 39352254}, {"filename": "/Assets/Foliage/Rocks/RockBasalt_MR.png", "start": 39352254, "end": 39560947}, {"filename": "/Assets/Foliage/Rocks/RockBasalt_Normal.png", "start": 39560947, "end": 39985448}, {"filename": "/Assets/Foliage/Rocks/Rocks011/Rocks011_1K-PNG_AmbientOcclusion.png", "start": 39985448, "end": 40150667}, {"filename": "/Assets/Foliage/Rocks/Rocks011/Rocks011_1K-PNG_Color.png", "start": 40150667, "end": 40584730}, {"filename": "/Assets/Foliage/Rocks/Rocks011/Rocks011_1K-PNG_Displacement.png", "start": 40584730, "end": 40991075}, {"filename": "/Assets/Foliage/Rocks/Rocks011/Rocks011_1K-PNG_NormalDX.png", "start": 40991075, "end": 41541826}, {"filename": "/Assets/Foliage/Rocks/Rocks011/Rocks011_1K-PNG_Roughness.png", "start": 41541826, "end": 41670748}, {"filename": "/Assets/Foliage/Rocks/Rocks011_Albedo.png", "start": 41670748, "end": 42123211}, {"filename": "/Assets/Foliage/Rocks/Rocks011_MR.png", "start": 42123211, "end": 42357603}, {"filename": "/Assets/Foliage/Rocks/Rocks011_Normal.png", "start": 42357603, "end": 42908721}, {"filename": "/Assets/Foliage/Rocks/Rocks016/Rocks016_1K-PNG_Color.png", "start": 42908721, "end": 43408647}, {"filename": "/Assets/Foliage/Rocks/Rocks016/Rocks016_1K-PNG_Displacement.png", "start": 43408647, "end": 43795789}, {"filename": "/Assets/Foliage/Rocks/Rocks016/Rocks016_1K-PNG_NormalDX.png", "start": 43795789, "end": 44301233}, {"filename": "/Assets/Foliage/Rocks/Rocks016/Rocks016_1K-PNG_Roughness.png", "start": 44301233, "end": 44424395}, {"filename": "/Assets/Foliage/Rocks/Rocks016_Albedo.png", "start": 44424395, "end": 44924321}, {"filename": "/Assets/Foliage/Rocks/Rocks016_MR.png", "start": 44924321, "end": 45176337}, {"filename": "/Assets/Foliage/Rocks/Rocks016_Normal.png", "start": 45176337, "end": 45682357}, {"filename": "/Assets/Foliage/web_stream.ready", "start": 45682357, "end": 45682367}], "remote_package_size": 45682367});

  })();
