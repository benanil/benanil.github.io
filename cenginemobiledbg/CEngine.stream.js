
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
      var PACKAGE_NAME = 'C:/CEngine/Build/WebMobileDbg/Site/CEngine.stream.data';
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
          Module['removeRunDependency']('datafile_C:/CEngine/Build/WebMobileDbg/Site/CEngine.stream.data');
      }
      Module['addRunDependency']('datafile_C:/CEngine/Build/WebMobileDbg/Site/CEngine.stream.data');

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
    loadPackage({"files": [{"filename": "/Assets/Foliage/Bark/Textures/s3dtrees_coastdriftwood02.png", "start": 0, "end": 1793378}, {"filename": "/Assets/Foliage/Bark/Textures/s3dtrees_coastdriftwood02_n.png", "start": 1793378, "end": 3642159}, {"filename": "/Assets/Foliage/Bark/Textures/s3dtrees_treepineforestlog02blank.png", "start": 3642159, "end": 11708859}, {"filename": "/Assets/Foliage/Bark/Textures/s3dtrees_treepineforestlog02blank_n.png", "start": 11708859, "end": 13748245}, {"filename": "/Assets/Foliage/Bark/s3dtrees_coastdriftwood02.gltf", "start": 13748245, "end": 13750698}, {"filename": "/Assets/Foliage/Bark/s3dtrees_coastdriftwood03.bin", "start": 13750698, "end": 13797026}, {"filename": "/Assets/Foliage/Bark/s3dtrees_treepineforestlog02blank.abm", "start": 13797026, "end": 13919917}, {"filename": "/Assets/Foliage/Bark/s3dtrees_treepineforestlog02blank.basis", "start": 13919917, "end": 19512529}, {"filename": "/Assets/Foliage/Bark/s3dtrees_treepineforestlog02blank.bdc", "start": 19512529, "end": 19512671}, {"filename": "/Assets/Foliage/Bark/s3dtrees_treepineforestlog02blank.bin", "start": 19512671, "end": 19585643}, {"filename": "/Assets/Foliage/Bark/s3dtrees_treepineforestlog02blank.gltf", "start": 19585643, "end": 19588143}, {"filename": "/Assets/Foliage/Bark/s3dtrees_treepineforestlog02blank_n.basis", "start": 19588143, "end": 20986428}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_1K-PNG_AmbientOcclusion.png", "start": 20986428, "end": 21158014}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_1K-PNG_Color.png", "start": 21158014, "end": 21706835}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_1K-PNG_Displacement.png", "start": 21706835, "end": 22127967}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_1K-PNG_NormalGL.png", "start": 22127967, "end": 22590305}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_1K-PNG_Roughness.png", "start": 22590305, "end": 22780955}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_Albedo.png", "start": 22780955, "end": 22917507}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_Normal.png", "start": 22917507, "end": 23023830}, {"filename": "/Assets/Foliage/CosmoTree/Bark014_RoughnessSmall.png", "start": 23023830, "end": 23035354}, {"filename": "/Assets/Foliage/CosmoTree/LICENSE.md", "start": 23035354, "end": 23036424}, {"filename": "/Assets/Foliage/CosmoTree/PineBark_Albedo.png", "start": 23036424, "end": 23158788}, {"filename": "/Assets/Foliage/CosmoTree/PineBark_Normal.png", "start": 23158788, "end": 23297463}, {"filename": "/Assets/Foliage/CosmoTree/PineBark_RoughnessSmall.png", "start": 23297463, "end": 23305329}, {"filename": "/Assets/Foliage/CosmoTree/WoodRings.png", "start": 23305329, "end": 23328627}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_01.png", "start": 23328627, "end": 23356461}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_02.png", "start": 23356461, "end": 23371647}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_03.png", "start": 23371647, "end": 23389479}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_04.png", "start": 23389479, "end": 23423357}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_05.png", "start": 23423357, "end": 23449150}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_06.png", "start": 23449150, "end": 23477212}, {"filename": "/Assets/Foliage/CosmoTree/branchlet_07.png", "start": 23477212, "end": 23502149}, {"filename": "/Assets/Foliage/CosmoTree/pine_bark_diff_1k.jpg", "start": 23502149, "end": 23582270}, {"filename": "/Assets/Foliage/CosmoTree/pine_bark_disp_1k.png", "start": 23582270, "end": 24024688}, {"filename": "/Assets/Foliage/Plants/Columbine.basis", "start": 24024688, "end": 25422973}, {"filename": "/Assets/Foliage/Plants/Textures/Columbine.png", "start": 25422973, "end": 25719436}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_bark01.png", "start": 25719436, "end": 26332945}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_bark01_n.png", "start": 26332945, "end": 27185479}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_fern_green_02.png", "start": 27185479, "end": 28039370}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_fern_green_02_n.png", "start": 28039370, "end": 28251058}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_leaves_castor_01.png", "start": 28251058, "end": 29190559}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_leaves_castor_01_N.png", "start": 29190559, "end": 29501173}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_mountain_flower_red.png", "start": 29501173, "end": 30019444}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_mountain_flower_red_n.png", "start": 30019444, "end": 30249996}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_weed_green_01.png", "start": 30249996, "end": 30959920}, {"filename": "/Assets/Foliage/Plants/Textures/s3dplants_weed_green_01_n.png", "start": 30959920, "end": 31123340}, {"filename": "/Assets/Foliage/Plants/columbinebush.abm", "start": 31123340, "end": 31149403}, {"filename": "/Assets/Foliage/Plants/columbinebush.bdc", "start": 31149403, "end": 31149452}, {"filename": "/Assets/Foliage/Plants/columbinebush.bin", "start": 31149452, "end": 31172752}, {"filename": "/Assets/Foliage/Plants/columbinebush.gltf", "start": 31172752, "end": 31174999}, {"filename": "/Assets/Foliage/Plants/s3dplants_bark01.basis", "start": 31174999, "end": 31524772}, {"filename": "/Assets/Foliage/Plants/s3dplants_bark01_n.basis", "start": 31524772, "end": 31874545}, {"filename": "/Assets/Foliage/Plants/s3dplants_fern_green_02.basis", "start": 31874545, "end": 33272830}, {"filename": "/Assets/Foliage/Plants/s3dplants_fern_green_02_n.basis", "start": 33272830, "end": 33622516}, {"filename": "/Assets/Foliage/Plants/s3dplants_leaves_castor_01.basis", "start": 33622516, "end": 35020801}, {"filename": "/Assets/Foliage/Plants/s3dplants_leaves_castor_01_N.basis", "start": 35020801, "end": 35370487}, {"filename": "/Assets/Foliage/Plants/s3dplants_mountain_flower_red.basis", "start": 35370487, "end": 36768772}, {"filename": "/Assets/Foliage/Plants/s3dplants_mountain_flower_red_n.basis", "start": 36768772, "end": 37118458}, {"filename": "/Assets/Foliage/Plants/s3dplants_mountainflower01red.abm", "start": 37118458, "end": 37129597}, {"filename": "/Assets/Foliage/Plants/s3dplants_mountainflower01red.bdc", "start": 37129597, "end": 37129735}, {"filename": "/Assets/Foliage/Plants/s3dplants_mountainflower01red.bin", "start": 37129735, "end": 37137363}, {"filename": "/Assets/Foliage/Plants/s3dplants_mountainflower01red.gltf", "start": 37137363, "end": 37139852}, {"filename": "/Assets/Foliage/Plants/s3dplants_pineshrub03.abm", "start": 37139852, "end": 37248099}, {"filename": "/Assets/Foliage/Plants/s3dplants_pineshrub03.bdc", "start": 37248099, "end": 37248341}, {"filename": "/Assets/Foliage/Plants/s3dplants_pineshrub03.bin", "start": 37248341, "end": 37331089}, {"filename": "/Assets/Foliage/Plants/s3dplants_pineshrub03.gltf", "start": 37331089, "end": 37335617}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern01.abm", "start": 37335617, "end": 37361528}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern01.bdc", "start": 37361528, "end": 37361654}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern01.bin", "start": 37361654, "end": 37379946}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern01.gltf", "start": 37379946, "end": 37382432}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern06.abm", "start": 37382432, "end": 37396279}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern06.bdc", "start": 37396279, "end": 37396405}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern06.bin", "start": 37396405, "end": 37405757}, {"filename": "/Assets/Foliage/Plants/s3dplants_swordfern06.gltf", "start": 37405757, "end": 37408243}, {"filename": "/Assets/Foliage/Plants/s3dplants_weed_green_01.basis", "start": 37408243, "end": 38806528}, {"filename": "/Assets/Foliage/Plants/s3dplants_weed_green_01_n.basis", "start": 38806528, "end": 39156214}, {"filename": "/Assets/Foliage/Rocks/RockBasalt_Albedo.png", "start": 39156214, "end": 39352072}, {"filename": "/Assets/Foliage/Rocks/RockBasalt_MR.png", "start": 39352072, "end": 39560765}, {"filename": "/Assets/Foliage/Rocks/RockBasalt_Normal.png", "start": 39560765, "end": 39985266}, {"filename": "/Assets/Foliage/Rocks/Rocks011/Rocks011_1K-PNG_AmbientOcclusion.png", "start": 39985266, "end": 40150485}, {"filename": "/Assets/Foliage/Rocks/Rocks011/Rocks011_1K-PNG_Color.png", "start": 40150485, "end": 40584548}, {"filename": "/Assets/Foliage/Rocks/Rocks011/Rocks011_1K-PNG_Displacement.png", "start": 40584548, "end": 40990893}, {"filename": "/Assets/Foliage/Rocks/Rocks011/Rocks011_1K-PNG_NormalDX.png", "start": 40990893, "end": 41541644}, {"filename": "/Assets/Foliage/Rocks/Rocks011/Rocks011_1K-PNG_Roughness.png", "start": 41541644, "end": 41670566}, {"filename": "/Assets/Foliage/Rocks/Rocks011_Albedo.png", "start": 41670566, "end": 42123029}, {"filename": "/Assets/Foliage/Rocks/Rocks011_MR.png", "start": 42123029, "end": 42357421}, {"filename": "/Assets/Foliage/Rocks/Rocks011_Normal.png", "start": 42357421, "end": 42908539}, {"filename": "/Assets/Foliage/Rocks/Rocks016/Rocks016_1K-PNG_Color.png", "start": 42908539, "end": 43408465}, {"filename": "/Assets/Foliage/Rocks/Rocks016/Rocks016_1K-PNG_Displacement.png", "start": 43408465, "end": 43795607}, {"filename": "/Assets/Foliage/Rocks/Rocks016/Rocks016_1K-PNG_NormalDX.png", "start": 43795607, "end": 44301051}, {"filename": "/Assets/Foliage/Rocks/Rocks016/Rocks016_1K-PNG_Roughness.png", "start": 44301051, "end": 44424213}, {"filename": "/Assets/Foliage/Rocks/Rocks016_Albedo.png", "start": 44424213, "end": 44924139}, {"filename": "/Assets/Foliage/Rocks/Rocks016_MR.png", "start": 44924139, "end": 45176155}, {"filename": "/Assets/Foliage/Rocks/Rocks016_Normal.png", "start": 45176155, "end": 45682175}, {"filename": "/Assets/Foliage/web_stream.ready", "start": 45682175, "end": 45682185}], "remote_package_size": 45682185});

  })();
