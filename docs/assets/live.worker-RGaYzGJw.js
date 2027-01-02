var Cg=Object.defineProperty;var jg=(Be,ye,dn)=>ye in Be?Cg(Be,ye,{enumerable:!0,configurable:!0,writable:!0,value:dn}):Be[ye]=dn;var P=(Be,ye,dn)=>jg(Be,typeof ye!="symbol"?ye+"":ye,dn);(function(){"use strict";const Be=[{id:"exposure",category:"display",label:"Exposure",min:.4,max:2.5,step:.05,default:1.18,decimals:2},{id:"hazeDensity",category:"display",label:"Haze density (unused)",min:0,max:8e-5,step:1e-6,default:18e-6,decimals:6},{id:"ambientStrength",category:"display",label:"Ambient light",min:.2,max:2,step:.05,default:1.15,decimals:2},{id:"ambientAtten",category:"display",label:"Ambient atten",min:.2,max:2.5,step:.05,default:.9,decimals:2},{id:"powder",category:"display",label:"Powder sugar",min:0,max:2,step:.05,default:.75,decimals:2},{id:"powderLength",category:"display",label:"Powder length",min:200,max:4e3,step:50,default:1200,unit:"m",decimals:0},{id:"stepSize",category:"display",label:"Ray step size",min:8,max:96,step:1,default:40,unit:"m",decimals:0},{id:"lodDistance",category:"display",label:"Cloud view distance",min:8e3,max:8e4,step:1e3,default:25e3,unit:"m",decimals:0},{id:"detailFadeNear",category:"display",label:"Detail near",min:1e3,max:2e4,step:250,default:6e3,unit:"m",decimals:0},{id:"detailFadeFar",category:"display",label:"Detail far",min:8e3,max:8e4,step:500,default:4e4,unit:"m",decimals:0},{id:"cloudResScale",category:"display",label:"Cloud resolution",min:.5,max:.9,step:.05,default:.7,decimals:2},{id:"cloudStepFloor",category:"display",label:"Cloud step floor",min:96,max:224,step:8,default:128,decimals:0},{id:"cloudTaaMix",category:"display",label:"Cloud TAA mix",min:0,max:1,step:.05,default:.62,decimals:2},{id:"shadowProbes",category:"display",label:"Shadow probes (unused)",min:0,max:2,step:1,default:0,decimals:0},{id:"dropletOpacity",category:"display",label:"Rain and hail opacity",min:.1,max:2,step:.05,default:1,decimals:2},{id:"dropletSize",category:"display",label:"Droplet size (unused)",min:.4,max:2.5,step:.05,default:1,decimals:2},{id:"fogStrength",category:"display",label:"Horizon haze",min:0,max:3,step:.05,default:1,decimals:2},{id:"groundBrightness",category:"display",label:"Ground bright",min:.4,max:1.8,step:.05,default:1,decimals:2},{id:"bloom",category:"display",label:"Bloom / glare",min:0,max:1,step:.05,default:.3,decimals:2},{id:"cloudGrain",category:"display",label:"Smooth cloud grain",min:0,max:1,step:.05,default:.85,decimals:2},{id:"moonlight",category:"display",label:"Moonlight",min:0,max:3,step:.1,default:1,decimals:1},{id:"rainbow",category:"display",label:"Rainbow",min:0,max:2,step:.1,default:1,decimals:1},{id:"mammatus",category:"display",label:"Mammatus and base waves",min:0,max:2,step:.1,default:1,decimals:1},{id:"fov",category:"display",label:"Field of view",min:18,max:80,step:1,default:68,unit:"°",decimals:0},{id:"moveSpeed",category:"display",label:"Move speed ×",min:.1,max:5,step:.05,default:1,decimals:2},{id:"sigmaIce",category:"clouds",label:"Ice extinction",min:5e-5,max:.004,step:5e-5,default:.0018,decimals:5},{id:"mammatusDepth",category:"clouds",label:"Mammatus depth",min:0,max:2e3,step:50,default:600,unit:"m",decimals:0},{id:"mammatusCell",category:"clouds",label:"Mammatus cell",min:400,max:4e3,step:50,default:1600,unit:"m",decimals:0},{id:"shaftMax",category:"clouds",label:"Shaft max",min:0,max:20,step:.5,default:7,decimals:1},{id:"iceStretchX",category:"clouds",label:"Ice stretch X",min:.2,max:2,step:.05,default:.55,decimals:2},{id:"iceStretchY",category:"clouds",label:"Ice stretch Y",min:.5,max:6,step:.1,default:2.8,decimals:1},{id:"iceStretchZ",category:"clouds",label:"Ice stretch Z",min:.2,max:2,step:.05,default:.55,decimals:2},{id:"phaseLiquidFwd",category:"clouds",label:"Liquid phase fwd",min:.2,max:.95,step:.01,default:.78,decimals:2},{id:"phaseLiquidBack",category:"clouds",label:"Liquid phase back",min:.05,max:.6,step:.01,default:.18,decimals:2},{id:"backWeight",category:"clouds",label:"Backscatter",min:0,max:1,step:.02,default:.28,decimals:2},{id:"multiScatterA",category:"clouds",label:"Multi-scatter A (unused)",min:.1,max:1,step:.05,default:.5,decimals:2},{id:"multiScatterB",category:"clouds",label:"Multi-scatter B (unused)",min:.1,max:1,step:.05,default:.5,decimals:2},{id:"multiScatterC",category:"clouds",label:"Multi-scatter C (unused)",min:.1,max:1,step:.05,default:.5,decimals:2},{id:"cloudSoftness",category:"clouds",label:"Wispy cloud edges",min:0,max:1.5,step:.05,default:1,decimals:2},{id:"anvilOpacity",category:"clouds",label:"Anvil opacity",min:.3,max:2,step:.05,default:1,decimals:2},{id:"rainShaftOpacity",category:"clouds",label:"Rain shaft opacity",min:.2,max:2.5,step:.05,default:1,decimals:2},{id:"cirrus",category:"clouds",label:"Cirrus / high cloud",min:0,max:1.5,step:.05,default:1,decimals:2},{id:"raggedBase",category:"clouds",label:"Cloud base: silky ↔ ragged",min:0,max:1,step:.05,default:.5,decimals:2},{id:"turquoise",category:"clouds",label:"Turquoise storm tint",min:0,max:1,step:.05,default:.5,decimals:2},{id:"vorticityBoost",category:"fluid",label:"Vorticity",min:0,max:5,step:.1,default:0,decimals:1},{id:"buoyancyScale",category:"fluid",label:"Buoyancy",min:.4,max:2,step:.05,default:1,decimals:2},{id:"viscosityScale",category:"fluid",label:"Viscosity",min:.2,max:3,step:.05,default:1,decimals:2},{id:"horizMixing",category:"fluid",label:"Horiz mixing",min:.2,max:3,step:.05,default:.75,decimals:2},{id:"vertMixing",category:"fluid",label:"Vert mixing",min:.2,max:3,step:.05,default:1,decimals:2},{id:"divergenceDamp",category:"fluid",label:"Div. damping",min:.2,max:3,step:.05,default:1,decimals:2},{id:"wDamping",category:"fluid",label:"W damping",min:0,max:2,step:.05,default:1,decimals:2},{id:"spongeStrength",category:"fluid",label:"Sponge strength",min:.2,max:3,step:.05,default:1,decimals:2},{id:"profileNudgeTau",category:"fluid",label:"Profile restore (h)",min:2,max:24,step:.5,default:18,decimals:1},{id:"qvFloorFrac",category:"fluid",label:"qv floor vs sounding",min:.05,max:.6,step:.05,default:.08,decimals:2},{id:"clearSkyCooling",category:"radiation",label:"Clear-sky cool (K/d)",min:0,max:4,step:.1,default:1,decimals:1},{id:"heatingNoiseAmp",category:"radiation",label:"Heating mottling",min:0,max:.25,step:.01,default:.12,decimals:2},{id:"coriolisScale",category:"fluid",label:"Coriolis",min:0,max:2,step:.05,default:1,decimals:2},{id:"pressureRelax",category:"fluid",label:"Pressure relax",min:.4,max:2,step:.05,default:1,decimals:2},{id:"advectionSharpness",category:"fluid",label:"Advection sharp",min:.5,max:1.5,step:.05,default:1,decimals:2},{id:"precipSpawn",category:"precip",label:"Particle density",min:.2,max:10,step:.05,default:1,decimals:2},{id:"rainFallVisual",category:"precip",label:"Rain fall speed",min:.3,max:2.5,step:.05,default:1,decimals:2},{id:"snowFallVisual",category:"precip",label:"Snow fall speed",min:.3,max:2.5,step:.05,default:1,decimals:2},{id:"precipWindDrag",category:"precip",label:"Wind lean",min:.2,max:2,step:.05,default:1,decimals:2},{id:"meltDepth",category:"precip",label:"Melt depth",min:100,max:2e3,step:50,default:600,unit:"m",decimals:0},{id:"rainSize",category:"precip",label:"Rain size",min:.4,max:2.5,step:.05,default:1,decimals:2},{id:"snowSize",category:"precip",label:"Snow size",min:.4,max:2.5,step:.05,default:1,decimals:2},{id:"precipStreak",category:"precip",label:"Streak length",min:.4,max:2.5,step:.05,default:1,decimals:2},{id:"hailLimitCm",category:"precip",label:"Hail size limit",min:1,max:20,step:.5,default:20,unit:" cm",decimals:1},{id:"condRate",category:"microphysics",label:"Condensation",min:.3,max:2.5,step:.05,default:1,decimals:2},{id:"autocRate",category:"microphysics",label:"Autoconversion",min:.2,max:3,step:.05,default:1,decimals:2},{id:"qcrit",category:"microphysics",label:"Cloud→rain thresh",min:.3,max:2.5,step:.05,default:1,decimals:2},{id:"accrRate",category:"microphysics",label:"Accretion",min:.2,max:3,step:.05,default:1,decimals:2},{id:"evapCloud",category:"microphysics",label:"Cloud evaporate",min:.2,max:3,step:.05,default:1,decimals:2},{id:"evapRain",category:"microphysics",label:"Rain evaporate",min:.2,max:3,step:.05,default:1,decimals:2},{id:"qcCap",category:"microphysics",label:"Cloud water cap",min:.4,max:2.5,step:.05,default:1,decimals:2},{id:"rainFallPhys",category:"microphysics",label:"Rain fall (phys)",min:.4,max:2,step:.05,default:1,decimals:2},{id:"iceAutoconvRate",category:"microphysics",label:"Ice→snow rate",min:.2,max:3,step:.05,default:1,decimals:2},{id:"iceAutoconvThresh",category:"microphysics",label:"Ice→snow thresh",min:.3,max:3,step:.05,default:1,decimals:2},{id:"snowToGraupelRate",category:"microphysics",label:"Snow→graupel rate",min:.2,max:3,step:.05,default:1,decimals:2},{id:"snowToGraupelThresh",category:"microphysics",label:"Snow→graupel thresh",min:.3,max:3,step:.05,default:1,decimals:2},{id:"hailGrowth",category:"microphysics",label:"Hail growth",min:.2,max:3,step:.05,default:1,decimals:2},{id:"iceNucleation",category:"microphysics",label:"Ice nucleation",min:.2,max:3,step:.05,default:1,decimals:2},{id:"rimingRate",category:"microphysics",label:"Riming",min:.2,max:3,step:.05,default:1,decimals:2},{id:"meltingRate",category:"microphysics",label:"Melting",min:.2,max:3,step:.05,default:1,decimals:2},{id:"terrainDrag",category:"terrain",label:"Surface drag",min:.2,max:3,step:.05,default:1,decimals:2},{id:"orographicLift",category:"terrain",label:"Orographic lift",min:0,max:2.5,step:.05,default:1,decimals:2},{id:"slopeWind",category:"terrain",label:"Slope winds",min:0,max:2.5,step:.05,default:1,decimals:2},{id:"terrainTau",category:"terrain",label:"Terrain W τ",min:.3,max:3,step:.05,default:1,decimals:2},{id:"sstTau",category:"terrain",label:"SST relax τ",min:.3,max:3,step:.05,default:1,decimals:2},{id:"soilMoistureFlux",category:"terrain",label:"Soil moisture",min:0,max:2.5,step:.05,default:1,decimals:2},{id:"vegMoistureFlux",category:"terrain",label:"Veg moisture",min:0,max:2.5,step:.05,default:1,decimals:2},{id:"roughnessVeg",category:"terrain",label:"Veg roughness",min:.2,max:2.5,step:.05,default:1,decimals:2},{id:"leeWaveDepth",category:"terrain",label:"Lee-wave depth",min:.4,max:2.5,step:.05,default:1,decimals:2},{id:"swHeating",category:"radiation",label:"SW heating",min:.2,max:2.5,step:.05,default:1,decimals:2},{id:"lwLandCooling",category:"radiation",label:"LW land cool",min:.2,max:2.5,step:.05,default:1,decimals:2},{id:"lwWaterCooling",category:"radiation",label:"LW water cool",min:.2,max:2.5,step:.05,default:1,decimals:2},{id:"landAlbedo",category:"radiation",label:"Land albedo",min:.05,max:.45,step:.01,default:.18,decimals:2},{id:"waterAlbedo",category:"radiation",label:"Water albedo",min:.02,max:.2,step:.005,default:.06,decimals:3},{id:"evaporativeLand",category:"radiation",label:"Land evaporative",min:.2,max:2,step:.05,default:1,decimals:2},{id:"evaporativeWater",category:"radiation",label:"Water evaporative",min:.2,max:2,step:.05,default:1,decimals:2},{id:"airMassSoft",category:"radiation",label:"Air-mass soft",min:.05,max:.4,step:.01,default:.12,decimals:2},{id:"heatDepth",category:"radiation",label:"Heat depth",min:.4,max:2,step:.05,default:1,decimals:2},{id:"nightCoolBoost",category:"radiation",label:"Night cool boost",min:.5,max:2,step:.05,default:1,decimals:2},{id:"slopeAspectGain",category:"radiation",label:"Slope aspect",min:0,max:2,step:.05,default:1,decimals:2},{id:"physicsPace",category:"speed",label:"Physics pace",min:.5,max:2,step:.05,default:1,decimals:2},{id:"slowPhysicsCadence",category:"speed",label:"Slow phys cadence",min:.4,max:2.5,step:.05,default:1,decimals:2},{id:"radiationPace",category:"speed",label:"Radiation pace",min:.4,max:2.5,step:.05,default:1,decimals:2},{id:"microphysicsPace",category:"speed",label:"Microphys pace",min:.4,max:2.5,step:.05,default:1,decimals:2},{id:"cflSafety",category:"speed",label:"CFL safety",min:.5,max:1.5,step:.05,default:1,decimals:2},{id:"chargeRate",category:"lightning",label:"Charge rate",min:.2,max:3,step:.05,default:1,decimals:2},{id:"chargeCap",category:"lightning",label:"Charge cap",min:10,max:80,step:1,default:40,decimals:0},{id:"flashThreshold",category:"lightning",label:"Flash threshold",min:.15,max:1.2,step:.01,default:.45,decimals:2},{id:"flashDecay",category:"lightning",label:"Flash decay τ",min:60,max:900,step:15,default:300,unit:"s",decimals:0},{id:"anvilBias",category:"lightning",label:"Anvil bias",min:0,max:2,step:.05,default:1,decimals:2},{id:"boltBrightness",category:"lightning",label:"Bolt brightness",min:.2,max:3,step:.05,default:1,decimals:2},{id:"boltDuration",category:"lightning",label:"Bolt duration",min:.3,max:2.5,step:.05,default:1,decimals:2},{id:"boltThickness",category:"lightning",label:"Bolt thickness",min:.4,max:2.5,step:.05,default:1.25,decimals:2},{id:"cgFraction",category:"lightning",label:"CG tendency",min:.2,max:2,step:.05,default:1,decimals:2},{id:"recombination",category:"lightning",label:"Recombination",min:.3,max:2.5,step:.05,default:1,decimals:2},{id:"bubbleStrengthScale",category:"storm",label:"Bubble strength",min:.3,max:2.5,step:.05,default:1,decimals:2},{id:"bubbleRadiusScale",category:"storm",label:"Bubble radius",min:.4,max:2,step:.05,default:1,decimals:2},{id:"synopticForce",category:"storm",label:"Synoptic force",min:.2,max:2.5,step:.05,default:1,decimals:2},{id:"frontForce",category:"storm",label:"Front strength",min:.2,max:2.5,step:.05,default:1,decimals:2},{id:"followStormGain",category:"storm",label:"Follow-storm gain",min:.2,max:2.5,step:.05,default:1,decimals:2},{id:"coldPoolStrength",category:"storm",label:"Cold-pool strength",min:.2,max:2.5,step:.05,default:1,decimals:2},{id:"tornadoStrength",category:"storm",label:"Tornado strength",min:.3,max:3,step:.05,default:1,decimals:2},{id:"nestAutoFrac",category:"storm",label:"Auto-nest size",min:.18,max:.4,step:.02,default:.28,decimals:2}],ye=[{id:"enableFog",category:"display",label:"Atmospheric fog (unused)",default:!0},{id:"enableShadowProbes",category:"display",label:"Cloud shadow probes (unused)",default:!1,hint:"Lighting is baked into LightVolume; probes are not sampled."},{id:"enablePowder",category:"display",label:"Powder-sugar edges",default:!0},{id:"enableGroundFlash",category:"display",label:"Ground CG flash",default:!0},{id:"enableCloudTAA",category:"display",label:"Cloud temporal AA",default:!0},{id:"enableDepthOcclusion",category:"display",label:"Depth occlusion",default:!0},{id:"enableSoftParticles",category:"display",label:"Soft precip particles",default:!0},{id:"enableSkyHaze",category:"display",label:"Horizon haze",default:!0},{id:"temporalSmooth",category:"display",label:"Sharpen over time",default:!0,hint:"Blends successive frames into a full-resolution picture: sharper clouds, no grain, almost no extra cost."},{id:"autoResolution",category:"display",label:"Auto resolution",default:!1,hint:"Drops the render resolution when the frame rate falls and raises it again, never above Cloud resolution."},{id:"enableMammatus",category:"clouds",label:"Mammatus pouches",default:!0},{id:"enableRainShafts",category:"clouds",label:"Rain shafts",default:!0},{id:"enableIceFibres",category:"clouds",label:"Ice fibre stretch",default:!0},{id:"enableMultiScatter",category:"clouds",label:"Multi-scatter (unused)",default:!1,hint:"Cheap march uses baked light; multi-scatter octaves removed."},{id:"enableAnvilHighlight",category:"clouds",label:"Anvil highlight",default:!0},{id:"enableBuoyancy",category:"fluid",label:"Buoyancy",default:!0},{id:"enableSponge",category:"fluid",label:"Domain sponges",default:!0},{id:"enableProfileNudge",category:"fluid",label:"Profile restore",default:!0},{id:"enableRK2Advection",category:"fluid",label:"RK2 / MUSCL advection",default:!0},{id:"enableDivergenceDamp",category:"fluid",label:"Divergence damping",default:!0},{id:"enableRainParticles",category:"precip",label:"Rain particles",default:!0},{id:"enableSnowParticles",category:"precip",label:"Snowflakes",default:!0},{id:"enableHailParticles",category:"precip",label:"Hail particles",default:!0},{id:"enablePrecipWind",category:"precip",label:"Wind leans the rain",default:!0},{id:"animateRain",category:"precip",label:"Animate rain",default:!0},{id:"enableVirga",category:"precip",label:"Virga / melt trail",default:!0},{id:"enableWarmRain",category:"microphysics",label:"Warm-rain Kessler",default:!0},{id:"enableColdMicro",category:"microphysics",label:"Cold microphysics",default:!0},{id:"enableHailProcess",category:"microphysics",label:"Hail growth",default:!0},{id:"enableIceNucleation",category:"microphysics",label:"Ice nucleation",default:!0},{id:"enableMelting",category:"microphysics",label:"Melting",default:!0},{id:"enableRiming",category:"microphysics",label:"Riming",default:!0},{id:"enableTerrainDrag",category:"terrain",label:"Surface drag",default:!0},{id:"enableOrographic",category:"terrain",label:"Orographic lift",default:!0},{id:"enableSlopeWinds",category:"terrain",label:"Slope winds",default:!0},{id:"enableSoilMoisture",category:"terrain",label:"Soil moisture flux",default:!0},{id:"enableSST",category:"terrain",label:"SST / water relax",default:!0},{id:"enableBuriedReset",category:"terrain",label:"Buried-cell reset",default:!0},{id:"enableLeeWaves",category:"terrain",label:"Lee-wave depth",default:!0},{id:"enableRadiation",category:"radiation",label:"Surface radiation",default:!0},{id:"enableSlopeAspect",category:"radiation",label:"Slope / aspect sun",default:!0},{id:"enableBowenSplit",category:"radiation",label:"Bowen evaporative split",default:!0},{id:"enableNightCooling",category:"radiation",label:"Night LW cooling",default:!0},{id:"enableLandWaterContrast",category:"radiation",label:"Land/water contrast",default:!0},{id:"enableLightning",category:"lightning",label:"Lightning flashes",default:!0},{id:"enableCharge",category:"lightning",label:"Charge buildup",default:!0},{id:"enableCG",category:"lightning",label:"Cloud-to-ground",default:!0},{id:"enableIC",category:"lightning",label:"Intra-cloud",default:!0},{id:"enableSpider",category:"lightning",label:"Spider lightning",default:!0},{id:"enableSprites",category:"lightning",label:"Sprites / halo",default:!0},{id:"enableAnvilLightning",category:"lightning",label:"Anvil-biased flashes",default:!0},{id:"enableSynoptic",category:"storm",label:"Synoptic forcing",default:!0},{id:"enableFronts",category:"storm",label:"Front forcing",default:!0},{id:"enableColdPool",category:"storm",label:"Cold-pool loading",default:!0},{id:"enableFollowStormGain",category:"storm",label:"Follow-storm gain",default:!0},{id:"enableBubbleScale",category:"storm",label:"Bubble strength scale",default:!0},{id:"enableTornadoes",category:"storm",label:"Tornadoes",default:!0,hint:"Rotating storms make tornadoes where they also spin near the ground. Off ends them at once, and they no longer act on wind, rain or cloud."},{id:"enableNestFollow",category:"storm",label:"Follow storm (nest)",default:!0},{id:"enableNestAutoSpawn",category:"storm",label:"Auto-spawn nest",default:!1}];function dn(){const n={};for(const t of Be)n[t.id]=t.default;return n}function Nd(n){const t=dn();if(!n)return t;for(const e of Be){const a=n[e.id];typeof a=="number"&&Number.isFinite(a)&&(t[e.id]=Math.min(e.max,Math.max(e.min,a)))}return t}Be.length,ye.length;const ol={enableVorticity:!1,enableWDamping:!1,enableCloudTopCooling:!1,enableBLMixing:!1,enableShallowCu:!1,enableSplitPhysics:!1,enableCFLClamp:!1,enablePhysicsPace:!1};function il(){const n={...ol};for(const t of ye)n[t.id]=t.default;return n}function Gd(n){const t=il();if(!n)return t;for(const e of ye){const a=n[e.id];typeof a=="boolean"&&(t[e.id]=a)}for(const e of Object.keys(ol)){const a=n[e];typeof a=="boolean"&&(t[e]=a)}return t}let fo=dn(),mo=il();function ct(){return fo}function zt(){return mo}function Ud(n){return fo=Nd({...fo,...n}),fo}function Wd(n){return mo=Gd({...mo,...n}),mo}const Le=[10,16,28],qe=(...n)=>[[0,...Le],...n],rt={scalar:qe([.1,65,95,115],[.2,110,145,170],[.3,160,195,205],[.4,215,205,150],[.5,230,165,80],[.6,225,110,35],[.75,200,60,25],[.875,165,30,60],[1,185,110,195]),diverging:[[0,28,76,154],[.1667,70,118,180],[.3333,130,165,210],[.5,240,240,240],[.6667,235,150,100],[.8333,210,90,60],[1,176,22,42]],unstable:[[0,176,22,42],[.1667,210,90,60],[.3333,235,150,100],[.5,240,240,240],[.6667,130,165,210],[.8333,70,118,180],[1,28,76,154]],cold:[[0,233,245,245],[.15,128,165,210],[.3,44,64,150],[.45,118,43,165],[.6,250,48,36],[.75,255,176,25],[.9,239,203,1],[1,167,190,188]],moist:[[0,122,84,52],[.16,176,142,100],[.32,224,212,176],[.44,176,220,168],[.58,86,176,96],[.72,14,116,74],[.86,40,92,140],[1,116,70,150]],humid:[[0,100,74,55],[.3,160,132,100],[.5,214,204,176],[.65,158,200,150],[.8,78,156,100],[.92,18,104,72],[1,10,66,92]],dry:[[0,28,112,84],[.2,126,182,134],[.4,222,220,184],[.6,206,164,108],[.8,158,98,54],[1,98,48,32]],intrusion:qe([.2,116,108,92],[.45,214,198,158],[.7,200,142,78],[1,122,60,30]),temp:[[0,116,169,176],[.0667,138,180,196],[.1333,158,185,212],[.2,165,170,210],[.2667,155,150,200],[.3333,142,120,190],[.4,115,100,175],[.4667,75,95,140],[.5333,90,125,110],[.6,140,165,130],[.6667,185,195,140],[.7333,230,220,150],[.8,220,180,110],[.8667,190,130,80],[.9333,155,75,50],[1,130,50,40]],spectral:[[0,92,66,156],[.1429,68,95,180],[.2857,60,140,200],[.4286,100,180,180],[.5714,165,210,145],[.7143,230,215,125],[.8571,220,130,65],[1,180,50,45]],wind:qe([.0667,65,85,105],[.1333,95,135,170],[.2,115,170,210],[.3,125,145,220],[.4,180,125,215],[.5,210,110,195],[.6,195,70,155],[.7,185,30,90],[.8,220,90,50],[.9,245,170,80],[1,250,235,100]),rain:qe([.0033,165,212,165],[.02,106,162,106],[.0667,232,209,134],[.1667,226,123,18],[.3333,220,65,16],[.6667,148,15,73],[1,195,121,210]),ice:qe([.06,62,92,124],[.25,96,146,190],[.5,158,198,224],[.75,216,232,242],[1,252,254,255]),cloud:qe([.05,66,74,84],[.3,122,130,140],[.65,190,196,202],[1,250,251,252]),height:qe([.05,74,92,104],[.2,82,132,158],[.4,142,196,188],[.55,232,214,138],[.7,228,134,48],[.85,200,52,48],[1,206,130,206]),sun:[[0,26,26,46],[.2,74,52,104],[.45,172,82,86],[.7,236,150,62],[.88,250,212,104],[1,255,246,206]],longwave:[[0,250,250,252],[.2,150,186,226],[.4,60,100,176],[.55,70,70,96],[.75,164,92,62],[1,246,190,104]],positive:qe([.1,96,44,44],[.45,214,62,44],[.75,248,150,72],[1,255,236,170]),cool:qe([.1,36,54,104],[.45,52,112,220],[.75,104,190,244],[1,220,246,255]),electric:qe([.08,62,48,98],[.35,130,70,176],[.65,232,116,152],[.85,252,200,96],[1,255,250,206])};function Q(n){const t=a=>a.toString(16).padStart(2,"0");return`linear-gradient(90deg,${rt[n].map(([a,o,r,i])=>`#${t(o)}${t(r)}${t(i)} ${(a*100).toFixed(2)}%`).join(",")})`}const Xe=rt.temp.map(([n,t,e,a])=>[Math.round(n*75-30),t,e,a]),le=287.05,te=461.5,ot=1004,Dt=25e5,Nt=9.81,Ie=1e5;function Pi(n){const t=n-273.15;return 611.2*Math.exp(17.67*t/(t+243.5))}const po=180,$d=360,yo=.25,la=Math.round(($d-po)/yo)+1,fn=new Float32Array(la);for(let n=0;n<la;n++)fn[n]=Pi(po+n*yo);function ze(n){const t=(n-po)/yo,e=Math.floor(t);if(e<=0)return fn[0];if(e>=la-1)return fn[la-1];const a=t-e;return fn[e]+(fn[e+1]-fn[e])*a}function rl(n,t,e,a,o,r=ze){if(e<=0)return 0;const i=n*o,s=n-Dt/ot*e*(n/Math.max(i,1)),l=Ae(r(s*o),a);if(t+e<=l)return e;const c=l-t;return c>0?Math.min(e,c):0}function Xt(n){return n!==sl&&(ll=Math.pow(Math.max(n,1)/Ie,le/ot),sl=n),ll}let sl=Number.NaN,ll=1;function Ae(n,t){return .622*n/Math.max(t-n,1)}function Pt(n,t){return Ae(Pi(n),t)}function Fi(n,t,e,a){const o=Math.floor((t-po)/yo);if(!(o>0&&o<la))return!1;const r=fn[o]*.999999;return e-r>1&&n*(e-r)<.621999*a*r}const Ei=.98,Vd=.12;function cl(n){const t=Ae(Math.min(hl(n.Td-273.15),Vd*n.p),n.p);return n.Td>n.T?t:Math.min(t,Pt(n.T,n.p)*Ei)}function mn(n,t,e){const a=yt(n,e);if(Fi(t,a,e,1))return Ei;const o=t/Pt(a,e);return o>1?o:Ei}function Hd(n,t,e){let a=n;for(let o=0;o<12;o++){const r=Pt(a,e);a+=(n-a+Dt/ot*(t-r))/(1+Dt*Dt*r/(ot*te*a*a))}return Math.max(n,a)}function Je(n){const t=Math.log(Math.max(n,1)/611.2);return 243.5*t/(17.67-t)}function hl(n){return 611.2*Math.exp(17.67*n/(n+243.5))}function _i(n,t){return n*Math.pow(Ie/Math.max(t,1),le/ot)}function yt(n,t){return n*Xt(t)}function Xd(n,t){const e=Math.hypot(n,t);if(e<1e-6)return{spd:0,dir:0};let a=Math.atan2(-n,-t)*180/Math.PI;return a<0&&(a+=360),{spd:e,dir:a}}function xo(n,t){if(n.length===0)return{z:t,p:Ie,T:288,Td:280,u:0,v:0};if(t<=n[0].z)return{...n[0],z:t};if(t>=n[n.length-1].z)return{...n[n.length-1],z:t};let e=0;for(;e<n.length-1&&n[e+1].z<t;)e++;const a=n[e],o=n[e+1],r=(t-a.z)/Math.max(o.z-a.z,1e-6),i=(s,l)=>s+(l-s)*r;return{z:t,p:i(a.p,o.p),T:i(a.T,o.T),Td:i(a.Td,o.Td),u:i(a.u,o.u),v:i(a.v,o.v)}}const Jt=128,ul=0,Ri=1,ca=2,Jd=.4,dl=8,Yd=60;let pn=null,wo=null,fl=0,ha=null,yn=null,go=null,vo=null,ua=null,da=null,Bi=22,bo=null,ml=0;function pl(n,t){if(fl++,wo=null,!n||n.length!==Jt*Jt){pn=null;return}let e=!1;for(let o=0;o<n.length;o++)if(n[o]>.02){e=!0;break}if(!e){pn=null;return}const a=new Float32Array(Jt*Jt);for(let o=0;o<a.length;o++)a[o]=n[o];pn=a,t&&t.length===a.length&&(wo=Float32Array.from(t))}function Kd(){return fl}function Qd(n,t){return!pn||!wo?null:Di(wo,Jt,n,t)}function yl(n,t){return pn?Di(pn,Jt,n,t):null}function Li(n){const{nx:t,ny:e}=n;if(yn&&yn.length===t*e)return yn;if(!pn)return null;const a=new Float32Array(t*e);for(let o=0;o<e;o++)for(let r=0;r<t;r++)a[r+o*t]=yl(r/Math.max(1,t-1),o/Math.max(1,e-1))??0;return a}function xl(n,t){bo=n,ml=t}function nt(n,t,e){if(!bo||ml!==n||bo.length<n)return 0;const a=bo[t+e*n]||0;return a>0?a:0}function wl(n,t,e,a){ha=n,yn=t,Bi=e,go=(a==null?void 0:a.kind)??null,vo=(a==null?void 0:a.temp)??null,ua=(a==null?void 0:a.soil)??null,da=(a==null?void 0:a.veg)??null}function Ii(n){const t=e=>e&&e.length===n?e:null;return{height:t(ha),soil:t(ua),veg:t(da)}}function Zd(n){return Math.max(0,Jd*n)}function t1(n){const t=n.heightAt(Math.max(0,n.nz-dl));return Math.max(0,Math.min(Zd(n.zTop),t))}function e1(n,t,e){if(t>.5)return 0;const a=t1(e);return n<=0?0:n<a?n:a}function n1(n,t){if(n<=0)return 0;let e=Math.ceil(t.levelOf(n));e<0&&(e=0);const a=Math.max(0,t.nz-dl);return e>a&&(e=a),e}function fa(n){let t=ae(n.x0),e=ae(n.x1),a=ae(n.y0),o=ae(n.y1);if(e<t){const c=t;t=e,e=c}if(o<a){const c=a;a=o,o=c}const r=gl(t,e),i=gl(a,o),s=n.refinement>=3?3:2,l={x0:r.a,x1:r.b,y0:i.a,y1:i.b,refinement:s};return n.follow===!1?l.follow=!1:n.follow===!0&&(l.follow=!0),l}function gl(n,t){if(t-n>=.2)return{a:n,b:t};const e=(n+t)*.5;let a=e-.1,o=e+.1;return a<0&&(o-=a,a=0),o>1&&(a-=o-1,o=1),{a:Math.max(0,a),b:Math.min(1,o)}}function vl(n,t){const e=fa(t),a=Math.max(.001,e.x1-e.x0),o=Math.max(.001,e.y1-e.y0),r=bl(Math.round(n.nx*a*e.refinement)),i=bl(Math.round(n.ny*o*e.refinement));return Of(r,i,n.nz,n.zTop,n.xExtent*a,n.yExtent*o,!1,n.lv.plan)}function bl(n){return n<16?16:n>192?192:n}function Di(n,t,e,a){if(n.length<t*t)return 0;const o=ae(e)*(t-1),r=ae(a)*(t-1),i=Math.floor(o),s=Math.floor(r),l=i+1<t?i+1:i,c=s+1<t?s+1:s,h=o-i,u=r-s,d=(y,x)=>n[y+t*x],p=d(i,s)*(1-h)+d(l,s)*h,f=d(i,c)*(1-h)+d(l,c)*h;return p*(1-u)+f*u}function Dn(n,t,e,a=0,o=0,r=1,i=1){const s=new Float32Array(t*e);if(!n||n.length<Jt*Jt)return s;const l=Math.max(1,t-1),c=Math.max(1,e-1);for(let h=0;h<e;h++){const u=o+h/c*(i-o);for(let d=0;d<t;d++){const p=a+d/l*(r-a);s[d+h*t]=Di(n,Jt,p,u)}}return s}function a1(n,t,e,a=0,o=0,r=1,i=1){const s=new Float32Array(t*e);if(!n||n.length<Jt*Jt)return s;const l=Math.max(1,t-1),c=Math.max(1,e-1),h=Math.max(1,Jt-1);for(let u=0;u<e;u++){const d=ae(o+u/c*(i-o)),p=Math.round(d*h);for(let f=0;f<t;f++){const y=ae(a+f/l*(r-a)),x=Math.round(y*h);s[f+u*t]=n[x+Jt*p]}}return s}function Ml(n){return n>=1.5?ca:n>=.5?Ri:ul}function Oi(n){const t=Jt*Jt,e=new Float32Array(t),a=new Float32Array(t),o=new Float32Array(t),r=new Float32Array(t),i=new Float32Array(t),s=new Float32Array(t),l=(n==null?void 0:n.sstC)??22;if(r.fill(l),!!(n!=null&&n.kind&&n.kind.length>=t))for(let h=0;h<t;h++)e[h]=Ml(n.kind[h]);else if(n!=null&&n.water&&n.water.length>=t)for(let h=0;h<t;h++)n.water[h]>.02&&(e[h]=ca);if(n!=null&&n.water&&n.water.length>=t)for(let h=0;h<t;h++)a[h]=n.water[h];for(let h=0;h<t;h++)e[h]===Ri?(a[h]=1,o[h]=0):e[h]===ca&&(a[h]<.02&&(a[h]=1),o[h]=a[h]);if(n!=null&&n.waterTemp&&n.waterTemp.length>=t)for(let h=0;h<t;h++)r[h]=n.waterTemp[h];if(n!=null&&n.soil&&n.soil.length>=t)for(let h=0;h<t;h++)i[h]=ae(n.soil[h]);if(n!=null&&n.veg&&n.veg.length>=t)for(let h=0;h<t;h++)s[h]=ae(n.veg[h]);return{kind:e,water:a,ocean:o,waterTemp:r,soil:i,veg:s}}function kl(n){return n?Oi(n).waterTemp:null}function ql(n){if(!n)return null;const t=Oi(n);let e=!1;for(let a=0;a<t.ocean.length;a++)if(t.ocean[a]>.02){e=!0;break}return e?t.ocean:null}function o1(n,t,e,a=0,o=0,r=1,i=1){const s=Oi(n),l=a1(s.kind,t,e,a,o,r,i),c=Dn(s.water,t,e,a,o,r,i),h=Dn(s.ocean,t,e,a,o,r,i),u=Dn(s.waterTemp,t,e,a,o,r,i),d=Dn(s.soil,t,e,a,o,r,i),p=Dn(s.veg,t,e,a,o,r,i);let f=!1,y=!1,x=!1;for(let w=0;w<l.length;w++)l[w]=Ml(l[w]),l[w]===Ri?(c[w]=1,h[w]=0,f=!0):l[w]===ca?(c[w]<h[w]&&(c[w]=h[w]),h[w]<.02&&(h[w]=1),c[w]<h[w]&&(c[w]=h[w]),f=!0):(h[w]=0,c[w]=0),d[w]>.02&&(y=!0),p[w]>.02&&(x=!0);return{kind:l,water:c,ocean:h,waterTemp:u,soil:d,veg:p,anyWater:f,anySoil:y,anyVeg:x}}function Ni(n,t,e){if(n>=1.5)return .06;if(n>=.5)return .08;const a=.3-.14*ae(t);return a+(.12-a)*ae(e)}function zl(n,t){if(n>=.5)return 2e-4;const e=ae(t);return .01+.8*e*e}function i1(n,t,e,a=0,o=0,r=1,i=1){const s=Dn(n,e.nx,e.ny,a,o,r,i),l=new Float32Array(e.nx*e.ny),c=new Uint16Array(e.nx*e.ny);for(let h=0;h<l.length;h++){const u=e1(s[h],t[h]||0,e.lv);l[h]=u,c[h]=n1(u,e.lv)}return{height:l,openK:c}}function Al(n,t,e=0,a=0,o=1,r=1){const i=o1(n,t.nx,t.ny,e,a,o,r);return{kind:i.anyWater?i.kind:null,temp:i.anyWater?i.waterTemp:null,water:i.anyWater?i.water:null,soil:i.anySoil?i.soil:null,veg:i.anyVeg?i.veg:null,...i1(n.terrain,i.ocean,t,e,a,o,r)}}function r1(n,t,e,a,o,r,i,s,l,c=!1){const h=(p,f)=>n[Ot(p,t,c)+t*Ot(f,e,c)],u=(h(a+1,o)-h(a-1,o))/(2*r),d=(h(a,o+1)-h(a,o-1))/(2*i);return s*u+l*d}function Sl(n,t){return n<=0?0:1-Math.exp(-n/t)}const Cl=Yd;function ae(n){return n<0?0:n>1?1:n}const s1=[[0,48,92,48],[800,140,150,90],[1800,170,140,90],[3e3,210,200,190],[4500,245,245,245]],l1=[[0,10,16,28],[5,90,140,70],[15,220,170,60],[30,180,50,40]],c1=[[0,220,65,16],[90,232,209,134],[180,67,96,117],[270,143,108,210],[360,220,65,16]],h1=[[-5,43,108,179],[0,238,238,238],[5,220,65,16]],u1=[[-12,43,108,179],[0,238,238,238],[12,220,65,16]],d1=[[0,120,100,70],[1,140,200,214],[2,18,72,120]],f1=[[0,150,100,52],[.5,90,110,130],[1,30,80,170]],m1=[[0,150,130,80],[.5,80,130,60],[1,20,90,36]],p1=[[0,20,30,40],[.15,90,110,80],[.35,220,210,180]],y1=[[0,40,80,110],[.2,140,140,90],[1,40,90,30]];function xe(n,t,e,a){const o=n[0][0],r=n[n.length-1][0],i=t<o?o:t>r?r:t;let s=0;for(;s<n.length-1&&i>n[s+1][0];)s++;const l=n[s],c=n[Math.min(n.length-1,s+1)],h=Math.max(1e-6,c[0]-l[0]),u=(i-l[0])/h;e[a]=Math.round(l[1]+(c[1]-l[1])*u),e[a+1]=Math.round(l[2]+(c[2]-l[2])*u),e[a+2]=Math.round(l[3]+(c[3]-l[3])*u),e[a+3]=255}function On(n,t){n[t]=10,n[t+1]=16,n[t+2]=28,n[t+3]=255}function x1(n,t,e,a){return(n+(a-1-t)*e)*4}function w1(n){return n==="elev"||n==="slope"||n==="aspect"||n==="orog"||n==="sst"||n==="coast"||n==="wkind"||n==="soilm"||n==="vegc"||n==="albedo"||n==="rough"}function g1(n,t,e,a){const{nx:o,ny:r,dx:i,dy:s}=t,l=ha&&ha.length===o*r?ha:null,c=yn&&yn.length===o*r?yn:null,h=go&&go.length===o*r?go:null,u=vo&&vo.length===o*r?vo:null,d=ua&&ua.length===o*r?ua:null,p=da&&da.length===o*r?da:null,f=(m,g)=>g>.5&&u?u[m]:Bi;let y=0,x=0;if(n==="coast")for(let m=0;m<r;m++)for(let g=0;g<o;g++){const v=g+m*o;if(c&&c[v]>.5)continue;const b=nt(o,g,m);y+=yt(e.theta[t.idx(g,m,b)],e.p0[b])-273.15,x++}const w=x>0?y/x:Bi;for(let m=0;m<r;m++)for(let g=0;g<o;g++){const v=g+m*o,b=x1(g,m,o,r),k=l?l[v]:0,M=c?c[v]:0,q=h?h[v]:M>.5?ca:ul,z=d&&q<.5?d[v]:0,A=p&&q<.5?p[v]:0;if(n==="elev")M>.5&&k<1?On(a,b):xe(s1,k,a,b);else if(n==="slope"||n==="aspect"||n==="orog"){const C=l?(l[Math.min(o-1,g+1)+o*m]-l[Math.max(0,g-1)+o*m])/(2*i):0,S=l?(l[g+o*Math.min(r-1,m+1)]-l[g+o*Math.max(0,m-1)])/(2*s):0;if(n==="slope"){const T=Math.atan(Math.hypot(C,S))*180/Math.PI;xe(l1,T,a,b)}else if(n==="aspect"){let T=Math.atan2(-C,-S)*180/Math.PI;T<0&&(T+=360),Math.hypot(C,S)>.004?xe(c1,T,a,b):On(a,b)}else{const T=nt(o,g,m),j=t.uCenter(e.u,g,m,T),E=t.vCenter(e.v,g,m,T);xe(h1,j*C+E*S,a,b)}}else n==="sst"?M>.5?xe(Xe,f(v,M),a,b):On(a,b):n==="coast"?M>.5?xe(u1,f(v,M)-w,a,b):On(a,b):n==="wkind"?xe(d1,q,a,b):n==="soilm"?M>.5?On(a,b):xe(f1,z,a,b):n==="vegc"?M>.5?On(a,b):xe(m1,A,a,b):n==="albedo"?xe(p1,Ni(q,z,A),a,b):xe(y1,zl(q,A),a,b)}}const xn={cold:{dTheta:-7.5,qDrop:.5,depth:2600,run:9e4,blunt:!0,nose:400,width:3e3,pace:1,converge:2.5,along:5,lift:1},warm:{dTheta:-5,qDrop:.22,depth:2600,run:35e4,blunt:!1,nose:350,width:8e3,pace:.55,converge:2,along:3,lift:.5},stationary:{dTheta:-4.5,qDrop:.3,depth:2e3,run:15e4,blunt:!1,nose:350,width:6e3,pace:0,converge:1,along:3,lift:.5},occluded:{dTheta:-6.5,qDrop:.45,depth:3e3,run:9e4,blunt:!0,nose:700,width:5e3,pace:.8,converge:1.5,along:3,lift:.5},dryline:{dTheta:2.4,qDrop:.65,depth:2600,run:1,blunt:!1,nose:2600,width:2e3,pace:.5,converge:2,along:2,lift:.8},outflow:{dTheta:-4.8,qDrop:.15,depth:900,run:12e3,blunt:!0,nose:300,width:1e3,pace:0,converge:1,along:0,lift:.8}},v1={...xn.warm,dTheta:-4,nose:700,width:5e3,pace:.8,converge:0,along:0,lift:0},b1=["cold","warm","stationary","dryline","outflow","occluded"];function Mo(n){const t=n<0?0:n>1?1:n;return t*t*(3-2*t)}function Gi(n){if(n.length<4)return!1;const t=n[0],e=n[n.length-1];return Math.hypot(t.x-e.x,t.y-e.y)<.04}function jl(n,t){if(n.length<2)return n.map(h=>({x:h.x,y:h.y}));const e=n.length-1,a=Gi(n),o=h=>a?n[(h%e+e)%e]:n[Math.max(0,Math.min(e,h))],r=[];for(let h=0;h<e;h++){const[u,d,p,f]=[o(h-1),o(h),o(h+1),o(h+2)];for(let y=0;y<8;y++){const x=y/8,w=m=>.5*(2*d[m]+(p[m]-u[m])*x+(2*u[m]-5*d[m]+4*p[m]-f[m])*x*x+(3*d[m]-u[m]-3*p[m]+f[m])*x**3);r.push({x:w("x"),y:w("y")})}}r.push({...a?n[0]:n[e]});const i=[0];for(let h=1;h<r.length;h++)i.push(i[h-1]+Math.hypot(r[h].x-r[h-1].x,r[h].y-r[h-1].y));const s=i[i.length-1];if(s<1e-6)return n.map(h=>({x:h.x,y:h.y}));const l=t??Math.max(5,Math.min(32,Math.ceil(s/.04)+1)),c=[];for(let h=0,u=0;h<l;h++){const d=s*h/(l-1);for(;u<r.length-2&&i[u+1]<d;)u++;const p=i[u+1]-i[u],f=p>1e-12?Math.min(1,(d-i[u])/p):0;c.push({x:r[u].x+f*(r[u+1].x-r[u].x),y:r[u].y+f*(r[u+1].y-r[u].y)})}return c}function Tl(n,t){const e=Gi(n),a=n.length,o=n.map(r=>({x:r.x,y:r.y}));for(let r=e?0:1;r<a-1;r++){const i=o[r>0?r-1:a-2],s=o[r+1];n[r].x+=t*(.5*(i.x+s.x)-o[r].x),n[r].y+=t*(.5*(i.y+s.y)-o[r].y)}e&&Object.assign(n[a-1],n[0])}const M1=.25,k1=2,Ui=.9;function Pl(n){const t=Number(n.force??1);return Number.isFinite(t)?Math.max(M1,Math.min(k1,t)):1}function Fl(n){if(n.strength!==void 0||n.points.length<2)return;const t=n.points.length>6;n.points=jl(n.points);for(let e=0;t&&e<4;e++)Tl(n.points,.5);n.strength=1}function q1(n,t){if(!t)return n.kind!=="warm";let e=0;for(let a=0;a+1<n.points.length;a++){const o=n.points[a],r=n.points[a+1];e+=o.x*r.y-r.x*o.y}return e>0==(n.kind!=="warm")}function El(n,t){if(t<=0)return n.nose;const e=1-Math.exp(-t/n.run);return n.nose+(n.depth-n.nose)*(n.blunt?Math.sqrt(e):e)}function z1(n,t){return .75*Math.sqrt(9.81*Math.abs(n.dTheta)*t*n.depth/300)}const A1=.14;function _l(n,t){return n.kind!=="cold"&&n.kind!=="warm"&&n.kind!=="occluded"?!1:[n.points[0],n.points[n.points.length-1]].some(a=>Bl(a,t)>.4)}function Rl(n,t,e,a){const o=n.length,r=s=>a?o-1-s:s;let i=e;for(let s=1;s<o;s++){const l=r(s-1),c=r(s),h=Math.hypot(n[c]-n[l],t[c]-t[l]);if(h>=i&&h>0)return{x:n[l]+i/h*(n[c]-n[l]),y:t[l]+i/h*(t[c]-t[l])};i-=h}return{x:n[r(o-1)],y:t[r(o-1)]}}function ko(n,t,e,a){const o=n.points.length,r=Gi(n.points),i=q1(n,r)!==e?1:0,s=new Float64Array(o),l=new Float64Array(o),c=new Float64Array(o),h=new Float64Array(o),u=new Float64Array(o);let d=0;for(let S=0;S<o;S++)s[S]=n.points[S].x*a.width,l[S]=n.points[S].y*a.height,S>0&&(d+=Math.hypot(s[S]-s[S-1],l[S]-l[S-1]));const p=Math.max(0,(n.strength??1)*(n.weight??1)*a.force*Pl(n)),f=i?1:-1,y=n.kind==="outflow"&&a.speed>0?z1(t,p):0,x=r?null:Rl(s,l,.2*d,!1),w=r?null:Rl(s,l,.2*d,!0);for(let S=0;S<o;S++){const T=S>0?S-1:r?o-2:0,j=S<o-1?S+1:r?1:o-1;let E=s[j]-s[T],F=l[j]-l[T];x&&S===0?(E=x.x-s[0],F=x.y-l[0]):w&&S===o-1&&(E=s[S]-w.x,F=l[S]-w.y);const _=Math.hypot(E,F)||1;c[S]=f*F/_,h[S]=-f*E/_}let m=0,g=0;if(_l(n,a))m=a.speed;else if(!r){const S=Math.hypot(s[o-1]-s[0],l[o-1]-l[0])||1,T=(e||n.kind==="warm"?-f:f)*t.pace*a.speed;m=T*(l[o-1]-l[0])/S,g=-T*(s[o-1]-s[0])/S}let v=0,b=0;for(let S=0;S<o;S++){const T=a.lowU*c[S]+a.lowV*h[S];u[S]=m*c[S]+g*h[S]+(y>0?y+.62*T:0),v+=u[S]/o,b+=T/o}const k=Math.min(a.width,a.height),M=Math.max(2*a.cell,Math.min(t.width,.06*k)),q=.5*(t.nose+El(t,Math.min(4e4,.3*k))),z=Math.max(t.converge,v-Math.min(b,v-t.converge)),A=9.81*Math.abs(t.dTheta)*Math.max(.05,p)*q/300,C=n.kind==="outflow"?1:n.kind==="dryline"?.25:Math.max(.05,Math.min(1,(z/.9)**2/A));return{spec:t,dry:n.kind==="dryline",closed:r,n:o,x:s,y:l,nx:c,ny:h,speed:u,goU:m,goV:g,left:i,half:M,reach:n.kind==="occluded"?1.5*M:0,amp:p,endFade:.5*d+4*M,warmReach:Math.max(4*M,Math.min(12e4,.3*k)),loose:C}}function Bl(n,t){let e=0;for(const a of t.lows)e=Math.max(e,Mo(1-Math.hypot(n.x-a.x,n.y-a.y)/A1));return e}function S1(n,t){const e=[];for(const a of n)!a.enabled||a.points.length<2||(e.push(ko(a,xn[a.kind]??xn.cold,!1,t)),a.kind==="occluded"&&e.push(ko(a,v1,!0,t)));return e.filter(a=>!a.dry).concat(e.filter(a=>a.dry))}function C1(n){return{shape:n,cold:0,wind:0,warm:0,top:0,soft:1,nx:1,ny:0,speed:0,lift:0}}function j1(n,t,e,a){const{x:o,y:r,n:i}=n;let s=1/0,l=0,c=0;for(let m=0;m<i-1;m++){const g=o[m],v=r[m],b=o[m+1]-g,k=r[m+1]-v,M=b*b+k*k;if(M<1e-6)continue;const q=((t-g)*b+(e-v)*k)/M,z=q<0?0:q>1?1:q,A=t-g-z*b,C=e-v-z*k,S=A*A+C*C;S<s&&(s=S,l=m,c=q)}const h=c<0?0:c>1?1:c;let u=n.nx[l]+h*(n.nx[l+1]-n.nx[l]),d=n.ny[l]+h*(n.ny[l+1]-n.ny[l]);const p=Math.hypot(u,d)||1;u/=p,d/=p;const f=t-o[l]-h*(o[l+1]-o[l]),y=e-r[l]-h*(r[l+1]-r[l]),x=f*u+y*d,w=!n.closed&&(l===0&&c<0||l===i-2&&c>1);a.behind=w?-x:x>0?-Math.sqrt(s):Math.sqrt(s),a.over=w?Math.sqrt(Math.max(0,s-x*x)):0,a.nx=u,a.ny=d,a.speed=n.speed[l]+h*(n.speed[l+1]-n.speed[l]),a.piece=l}function T1(n,t,e,a,o){const r=t?n.n-1:0;o.nx=n.nx[r],o.ny=n.ny[r];const i=e-n.x[r],s=a-n.y[r];o.behind=-(i*o.nx+s*o.ny);const c=(t?1:-1)*(n.left?1:-1)*(-i*o.ny+s*o.nx);return o.over=Math.max(0,c),o.speed=n.speed[r],o.piece=t?n.n-2:0,c>0}const Ye={behind:0,over:0,nx:1,ny:0,speed:0,piece:0},Ll={behind:0,over:0,nx:1,ny:0,speed:0,piece:0};function P1(n,t,e){const a=e.shape;if(j1(a,n,t,Ye),Il(a,Ye,e),!a.closed){const o=Math.hypot(n-a.x[0],t-a.y[0])<Math.hypot(n-a.x[a.n-1],t-a.y[a.n-1]);if(T1(a,o,n,t,Ll)||Ye.over>0){const i=Math.hypot(Ye.behind,Ye.over),s=Math.hypot(n-a.x[o?a.n-1:0],t-a.y[o?a.n-1:0]),l=.5*(1-Mo((s-i)/(.5*i+a.half)));if(l>0){const{cold:c,wind:h,warm:u,top:d,lift:p}=e;Il(a,Ll,e),e.cold=c+l*(e.cold-c),e.wind=h+l*(e.wind-h),e.warm=u+l*(e.warm-u),e.top=d+l*(e.top-d),e.lift=p+l*(e.lift-p),e.soft=Math.min(e.top,200+.15*e.top),e.nx=Ye.nx,e.ny=Ye.ny,e.speed=Ye.speed}}}return e.cold>1e-4||e.warm>.001||e.lift>.001}function Il(n,t,e){const a=n.half+.35*t.over,o=t.over>0?Math.exp(-((t.over/n.endFade)**2)):1,r=t.behind+n.reach,i=Mo((r+a)/(2*a)),s=Math.min(1,n.amp)*o;e.cold=i*n.amp*o,e.wind=i*s,e.warm=s*(1-i)*Math.exp(Math.min(0,r)/n.warmReach),e.top=El(n.spec,r+a),e.soft=Math.min(e.top,200+.15*e.top),e.nx=t.nx,e.ny=t.ny,e.speed=t.speed;const l=t.behind/(1.5*a);e.lift=n.spec.lift*n.amp*o*Math.exp(-l*l)}const Wi=7e3;function F1(n,t,e,a,o,r,i){let s=0,l=0,c=1,h=1,u=0,d=0,p=0;const f=e<Wi?Math.exp(-e/1500):0;for(let y=0;y<t;y++){const x=n[y],{spec:w,loose:m,dry:g}=x.shape,v=e<=x.top-x.soft?1:e>=x.top+x.soft?0:1-Mo((e-x.top+x.soft)/(2*x.soft));if(v>0&&x.cold>0){const M=x.cold*v,q=1-.25*Math.min(1,e/x.top);if(g){const z=M*Math.max(0,1-p);s+=w.dTheta*z*q,l+=(1-m)*w.dTheta*z*q;const A=Math.min(Ui,w.qDrop*z);c*=1-A,h*=1-(1-m)*A}else{const z=w.dTheta*M*q,A=Math.min(Ui,w.qDrop*M);z<s&&(s=z),(1-m)*z<l&&(l=(1-m)*z),1-A<c&&(c=1-A),1-(1-m)*A<h&&(h=1-(1-m)*A),M>p&&(p=M)}}const b=x.wind*v,k=x.warm*f;if(b>1e-4||k>1e-4){const M=(a+u)*x.nx+(o+d)*x.ny,q=x.speed-w.converge,z=b*(x.speed-M)+k*(Math.min(M,q)-M),A=r*w.along*(k-.5*b);u+=z*x.nx-A*x.ny,d+=z*x.ny+A*x.nx}}i.dTheta=s,i.qScale=Math.max(0,c),i.du=u,i.dv=d,i.heldTheta=l,i.heldScale=Math.max(0,h)}const Dl=6;function E1(n,t){const e=ko(n,xn[n.kind]??xn.cold,!1,t),a=_l(n,t)?Math.min(Dl,(n.kind==="warm"?.05:.2)*t.speed):Dl;return n.points.map((o,r)=>{var d,p;if(!(t.speed>0))return{u:0,v:0};const i=e.nx[r],s=e.ny[r],l=(d=t.turning)==null?void 0:d.call(t,o.x,o.y),c=l?.7*(l.u*i+l.v*s):0,u=(e.speed[r]-e.goU*i-e.goV*s+Math.max(-a,Math.min(a,c))+(((p=n.pull)==null?void 0:p[r])??0))*(1-Bl(o,t));return{u:e.goU+u*i,v:e.goV+u*s}})}const _1=900;function R1(n,t){var s;const e=n.points;let a=1/0,o=0,r=1,i=0;for(let l=1;l<e.length;l++){const c=Math.hypot(e[l].x-e[l-1].x,e[l].y-e[l-1].y);a=Math.min(a,c),c>o&&(r=l),o=Math.max(o,c),i+=c}if(i/(e.length-1)>.06&&e.length<32){const l=e[r-1],c=e[r];e.splice(r,0,{x:.5*(l.x+c.x),y:.5*(l.y+c.y)}),(s=n.pull)==null||s.splice(r,0,.5*(n.pull[r-1]+n.pull[r]))}else if(o>1.2*a){const l=Math.min(1,t/_1);jl(e,e.length).forEach((c,h)=>{e[h].x+=l*(c.x-e[h].x),e[h].y+=l*(c.y-e[h].y)})}}const Ol=500;function B1(n,t,e){const{nx:a,ny:o,nz:r,lv:i}=n,s=a*o,l=new Float32Array(s),c=new Float32Array(s);for(let h=0;h<s;h++){const u=e?Math.min(r-1,e[h]):0;let d=0;for(let p=u;p<r&&(d===0||i.zc[p]-i.zf[u]<Ol);p++,d++)l[h]+=t.theta[h+p*s],c[h]+=t.qv[h+p*s];l[h]/=d,c[h]/=d}return{nx:a,ny:o,theta:l,qv:c}}const L1=600,Nl=6,I1=3600,De=21;function D1(n,t,e,a){var i;if(!(e.speed>0)||a<=0)return;const o=(s,l,c)=>{const h=Math.max(0,Math.min(t.nx-1.001,l/e.width*(t.nx-1))),u=Math.max(0,Math.min(t.ny-1.001,c/e.height*(t.ny-1))),d=Math.floor(h),p=Math.floor(u),f=h-d,y=u-p,x=d+p*t.nx,w=t.ny>1?t.nx:0;return(1-y)*((1-f)*s[x]+f*s[x+1])+y*((1-f)*s[x+w]+f*s[x+w+1])},r=new Float64Array(De);for(const s of n){if(!s.enabled||s.points.length<2||s.kind==="occluded")continue;const l=ko(s,xn[s.kind]??xn.cold,!1,e),c=s.kind==="dryline",h=c?t.qv:t.theta,u=3*l.half,d=2*u/(De-1),p=s.points.length,f=new Array(p).fill(NaN);let y=0,x=0;for(let g=0;g<p;g++){const v=l.x[g],b=l.y[g],k=u*Math.abs(l.nx[g]),M=u*Math.abs(l.ny[g]);if(v<k||b<M||v>e.width-k||b>e.height-M)continue;for(let F=0;F<De;F++){const _=F*d-u;r[F]=o(h,v+_*l.nx[g],b+_*l.ny[g])}const q=(r[0]+r[1]+r[2]+r[3])/4,z=(r[De-1]+r[De-2]+r[De-3]+r[De-4])/4,A=z-q,C=e.force*Pl(s),S=c?Math.min(Ui,l.spec.qDrop*C)*z:Math.abs(l.spec.dTheta)*C,T=S>1e-6?Math.max(0,A/S):0;if(y+=T,x++,T<.3*Math.max(.3,s.strength??1))continue;let j=0;for(let F=0;F<De;F++){const _=Math.max(0,Math.min(1,(z-r[F])/A));j+=(F===0||F===De-1?.5:1)*_}const E=j*d-u;f[g]=Math.max(-Nl,Math.min(Nl,E/L1))}if(x>0){const g=s.strength??1,v=Math.max(.05,Math.min(1.3,y/x));s.strength=g+(v-g)*(1-Math.exp(-a/I1))}let w=f.map((g,v)=>{let b=0,k=0;for(let M=-2;M<=2;M++){const q=f[v+M];if(q===void 0||Number.isNaN(q))continue;const z=3-Math.abs(M);b+=z*q,k+=z}return k>0?b/k:Number.NaN});w=w.map(g=>Number.isNaN(g)?0:g);const m=((i=s.pull)==null?void 0:i.length)===p?s.pull:w;s.pull=w.map((g,v)=>.5*(g+m[v])),Tl(s.points,.06)}}function O1(n,t){let e=0;for(let a=0;a<t;a++){const o=n[a];o.shape.dry||(e=Math.max(e,-o.shape.spec.dTheta*.875*o.cold*o.top*(1-o.shape.loose)))}return e}class N1{constructor(){P(this,"z",[]);P(this,"u",[]);P(this,"v",[]);P(this,"cached",null)}set(t,e,a){this.z=Array.from(t.zc),this.u=Array.from(e),this.v=Array.from(a),this.cached=null}at(t){const e=this.z.length;if(!e)return{u:0,v:0};let a=0;for(;a<e-2&&this.z[a+1]<t;)a++;const o=Math.min(e-1,a+1),r=this.z[o]-this.z[a],i=r>0?Math.max(0,Math.min(1,(t-this.z[a])/r)):0;return{u:this.u[a]+i*(this.u[o]-this.u[a]),v:this.v[a]+i*(this.v[o]-this.v[a])}}on(t){var e;if(((e=this.cached)==null?void 0:e.key)!==t.key){const a=Array.from(t.zc,o=>this.at(o));this.cached={key:t.key,u:Float64Array.from(a,o=>o.u),v:Float64Array.from(a,o=>o.v)}}return this.cached}}function Gl(n){const t=n<0?0:n>1?1:n;return t*t*(3-2*t)}function Ul(){return{marine:!0,latitudeDeg:35,enabled:!0,jetstream:!1,jetstreamSouth:.5,move:!0,moveSpeed:35,fronts:[{id:"front-cold",kind:"cold",enabled:!0,points:[{x:.02,y:.2},{x:.42,y:.6},{x:.84,y:.98}]},{id:"front-dry",kind:"dryline",enabled:!0,points:[{x:.4,y:.02},{x:.4,y:.28},{x:.4,y:.52}]}],centers:[]}}function Wl(n){return{marine:n.marine,latitudeDeg:n.latitudeDeg,enabled:n.enabled,jetstream:n.jetstream,jetstreamSouth:n.jetstreamSouth,move:n.move,moveSpeed:n.moveSpeed,autoGenerate:n.autoGenerate,fronts:n.fronts.map(t=>({...t,points:t.points.map(e=>({x:e.x,y:e.y})),...t.pull&&{pull:[...t.pull]}})),centers:n.centers.map(t=>({...t}))}}let Rt=Ul();function $i(n){Rt=Wl(n??Ul());for(const t of Rt.fronts)Fl(t)}function Gt(){return Rt}let G1=0;function wn(n,t){return n+Math.random()*(t-n)}function $l(n,t){return Math.floor(wn(n,t+1))}function U1(n,t,e,a,o=Math.random()<.7){const r=o?"low":"high",i=[{id:`gen-${n}-${r}`,kind:r,enabled:!0,x:t,y:e,hPa:o?$l(5,10):$l(4,8)}];if(!o)return{fronts:[],centers:i};const s=a?-1:1,l=(d,p,f)=>{const y=[{x:t,y:e}];for(let x=1;x<=5;x++){const w=(p+(f-p)*(x-.5)/5)*Math.PI/180,m=y[x-1];y.push({x:m.x+d/5*Math.cos(w),y:m.y+d/5*Math.sin(w)*s})}return y},c=wn(-10,10),h=l(wn(.35,.6),-80+c,-135+c);a||h.reverse();const u=[{id:`gen-${n}-cold`,kind:"cold",enabled:!0,points:h}];if(Math.random()<.7){const d=l(wn(.25,.4),-5+c,-40+c);a||d.reverse(),u.push({id:`gen-${n}-warm`,kind:"warm",enabled:!0,points:d})}return{fronts:u,centers:i}}let qo=0,gn=0,Oe={u:0,v:0};function W1(n,t){Oe={u:n,v:t}}function zo(){return Math.floor(qo*128)}function Ao(n){return n.move?Math.max(0,n.moveSpeed??35)/3.6:0}function Vi(n,t){const e=ma.at(500),a=n.centers.filter(o=>o.enabled);return{width:(t??Bt).width,height:(t??Bt).height,cell:t?0:Bt.cell,speed:Ao(n),hemisphere:n.latitudeDeg>=0?1:-1,force:Math.max(0,ct().frontForce),lowU:e.u,lowV:e.v,lows:a.filter(o=>o.kind==="low"),turning:a.length?(o,r)=>{const i=Ql({...n,marine:!1,jetstream:!1},o,r,{...Zl});return{u:i.du1600,v:i.dv1600}}:null}}const $1=3*3600;function V1(n){return Math.min($1,.4*Bt.width/Math.max(1,Ao(n)))}function Vl(n,t){const e=Vi(n),a=t/e.width,o=t/e.height;let r=Math.abs(Oe.u*a)+Math.abs(Oe.v*o);for(const i of n.fronts){if(!i.enabled||i.points.length<2)continue;const s=i.points.every(c=>c.x>2.5||c.x<-1.5||c.y>2.5||c.y<-1.5),l=E1(i,e);if(i.points.forEach((c,h)=>{const u=(s?0:l[h].u)-Oe.u,d=(s?0:l[h].v)-Oe.v;c.x+=u*a,c.y+=d*o,r=Math.max(r,Math.abs(u*a)+Math.abs(d*o))}),R1(i,t),i.weight!==void 0){const c=t/V1(n);i.weight=Math.max(0,Math.min(1,i.weight+(i.leaving?-c:c)))}}for(const i of n.centers)i.enabled&&(i.x+=(e.speed-Oe.u)*a,i.y-=Oe.v*o,r=Math.max(r,e.speed*a));return r}function Hl(n){const t=n.fronts.some(a=>a.weight!==void 0&&(a.leaving||a.weight<1)),e=Ao(n)+Math.hypot(Oe.u,Oe.v);return e>0?Math.min(t?60:1/0,.2*Bt.cell/e):1/0}function H1(n){const t=a=>a.startsWith("gen-")?a.split("-").slice(0,2).join("-"):"",e=new Set([...n.fronts,...n.centers].map(a=>t(a.id)).filter(Boolean));for(const a of e){const o=n.fronts.filter(h=>t(h.id)===a),r=n.centers.filter(h=>t(h.id)===a),i=o.some(h=>h.leaving),s=i&&o.every(h=>(h.weight??0)<.02),l=h=>h.x>-.12&&h.x<1.12&&h.y>-.12&&h.y<1.12,c=r.every(h=>h.x>1.3)&&!o.some(h=>h.points.some(l));if(c&&!i){const h=n.latitudeDeg<0,u=U1(++G1,wn(-.6,-.45),h?wn(.25,.55):wn(.45,.75),h);for(const d of u.fronts)Fl(d),d.weight=0;n.fronts.push(...u.fronts),n.centers.push(...u.centers);for(const d of o)d.weight??(d.weight=1),d.leaving=!0}(s||c&&!o.length)&&(n.fronts=n.fronts.filter(h=>t(h.id)!==a),n.centers=n.centers.filter(h=>t(h.id)!==a))}}function X1(n){if(Rt.autoGenerate)return null;const t=Wl(Rt);return Rt.enabled!==!1&&gn+n>=Hl(Rt)&&Vl(t,gn+n),t}function Xl(n){if(Rt.enabled===!1)return;gn+=n;const t=Hl(Rt);if(gn<t){t===1/0&&(gn=0);return}qo+=Vl(Rt,gn),gn=0,Rt.autoGenerate&&H1(Rt)}const Jl=60;function Hi(){return Rt.enabled!==!1&&Ao(Rt)>0&&Rt.fronts.some(n=>n.enabled&&n.points.length>=2)}function Yl(n,t){Hi()&&D1(Rt.fronts,n,Vi(Rt),t)}const Bt={width:32e4,height:32e4,cell:0,rho:1.2,theta:0,exner:1},ma=new N1;function Kl(n,t,e,a,o=0){Bt.cell=o,Bt.width=Math.max(1,n),Bt.height=Math.max(1,t),Bt.rho=a/(287.05*e),Bt.exner=e/_i(e,a),Bt.theta=e/Bt.exner}function J1(){const n=Bt,t=ma.at(500);return[n.width,n.height,n.cell,n.rho,n.theta,n.exner,t.u,t.v]}const Y1=72921e-9;function K1(n,t,e,a){const o=.5*a*e;return n?Math.sqrt(o*o+e*t)-o:o-Math.sqrt(Math.max(0,o*o-e*t))}function Ql(n,t,e,a){const o=a;if(o.dTheta1400=0,o.dTheta450=0,o.qPull450=0,o.du1600=0,o.dv1600=0,o.du450=0,o.dv450=0,o.duJet=0,o.dvJet=0,n.enabled===!1)return o;const r=n.latitudeDeg>=0?1:-1,i=.16,s=Math.max(1e-6,2*Y1*Math.abs(Math.sin(n.latitudeDeg*Math.PI/180)));for(const h of n.centers){if(!h.enabled)continue;const u=t-h.x,d=e-h.y,p=Math.exp(-(u*u+d*d)/(2*i*i)),f=h.kind==="low",y=(f?1:-1)*Math.abs(h.hPa)*100*p/(i*i*Bt.rho),x=y*u/Bt.width,w=y*d/Bt.height,m=Math.hypot(x,w);if(m>1e-9){const g=Math.hypot(u*Bt.width,d*Bt.height),v=Math.min(60,K1(f,m,g,s));o.du1600+=r*v*-w/m,o.dv1600+=r*v*x/m}o.dTheta1400+=(h.kind==="low"?1.6:-1.6)*p}const l=yl(t,e),c=l!==null?l:n.marine?Gl((t-.7)/.1)*Gl((.3-e)/.1):0;if(c>0){const h=l!==null?Qd(t,e):null;if(o.qPull450+=c*.55,h!==null&&Bt.theta>0){const u=(h+273.15)/Bt.exner-Bt.theta;o.dTheta450+=c*Math.max(-8,Math.min(4,.8*u))}else o.dTheta450+=c*-2.6,o.du450+=c*-5,o.dv450+=c*5}if(n.jetstream){const h=n.jetstreamSouth!==void 0?Math.max(0,Math.min(1,n.jetstreamSouth)):.5,u=.6+h*.3,d=.15+(1-h)*.05,p=Math.abs(e-u),f=Math.exp(-(p*p)/(2*d*d));if(f>.01){const y=40+h*30;o.duJet+=y*f*1.2,o.dvJet+=y*f*.15*(t-.5)}}return o}const Zl={dTheta1400:0,dTheta450:0,qPull450:0,du1600:0,dv1600:0,du450:0,dv450:0,duJet:0,dvJet:0};function vn(n){const t=()=>new Float64Array(n);return{dTheta:t(),qScale:t(),du:t(),dv:t(),heldTheta:t(),heldScale:t(),lift:0}}function tc(n,t){const e=a=>Float64Array.from(t,a);return{key:n,z450:e(a=>Math.exp(-a/450)),z1400:e(a=>Math.exp(-a/1400)),z1600:e(a=>Math.exp(-a/1600)),zJet:e(a=>Math.exp(-(((a-9e3)/2500)**2)))}}let pa=null;class bn{constructor(t,e=Bt){P(this,"on");P(this,"shapes");P(this,"feet");P(this,"near");P(this,"hemisphere");P(this,"weights",{...Zl});P(this,"air",{dTheta:0,qScale:1,du:0,dv:0,heldTheta:0,heldScale:1});this.setup=t,this.size=e,this.on=t.enabled!==!1,this.shapes=this.on?S1(t.fronts,Vi(t,e===Bt?void 0:e)):[],this.feet=this.shapes.map(C1),this.near=[...this.feet],this.hemisphere=t.latitudeDeg>=0?1:-1}stand(t,e){let a=0;for(const o of this.feet)P1(t*this.size.width,e*this.size.height,o)&&(this.near[a++]=o);return a}levels(t){if(!this.on)return 0;if(this.setup.jetstream||this.setup.centers.some(a=>a.enabled))return t.nz;let e=0;for(;e<t.nz&&t.zc[e]<Wi;)e++;return e}column(t,e,a,o){(pa==null?void 0:pa.key)!==a.key&&(pa=tc(a.key,a.zc)),this.fill(t,e,a.zc,pa,ma.on(a),o)}sample(t,e,a){const o=vn(1),r=ma.at(a);return this.fill(t,e,[a],tc("",[a]),{u:[r.u],v:[r.v]},o),{dTheta:o.dTheta[0],qScale:o.qScale[0],du:o.du[0],dv:o.dv[0]}}coldWeight(t,e){return 9.81*Bt.rho*O1(this.near,this.stand(t,e))/300}fill(t,e,a,o,r,i){const{dTheta:s,qScale:l,du:c,dv:h,heldTheta:u,heldScale:d}=i;if(s.fill(0),l.fill(1),c.fill(0),h.fill(0),u.fill(0),d.fill(1),i.lift=0,!this.on)return;const p=a.length,f=this.stand(t,e),{near:y,air:x}=this;for(let m=0;m<f;m++)i.lift=Math.max(i.lift,y[m].lift);for(let m=0;f>0&&m<p&&a[m]<Wi;m++)F1(y,f,a[m],r.u[m],r.v[m],this.hemisphere,x),s[m]=x.dTheta,l[m]=x.qScale,c[m]=x.du,h[m]=x.dv,u[m]=x.heldTheta,d[m]=x.heldScale;const w=Ql(this.setup,t,e,this.weights);for(let m=0;m<p;m++){const g=w.dTheta1400*o.z1400[m]+w.dTheta450*o.z450[m];s[m]=Math.max(-18,Math.min(8,s[m]+g)),u[m]=Math.max(-18,Math.min(8,u[m]+g)),c[m]+=w.du1600*o.z1600[m]+w.du450*o.z450[m]+w.duJet*o.zJet[m],h[m]+=w.dv1600*o.z1600[m]+w.dv450*o.z450[m]+w.dvJet*o.zJet[m];const v=w.qPull450*o.z450[m];v>0&&(l[m]+=(1.02-l[m])*v,d[m]+=(1.02-d[m])*v)}}}function Xi(n,t,e){return new bn(Rt).sample(n,t,e)}let Nn=null;function Ji(n,t){let e=0;const a=.16;if(Rt.enabled===!1)return e;for(const o of Rt.centers){if(!o.enabled)continue;const r=Math.hypot(n-o.x,t-o.y),i=Math.exp(-(r*r)/(2*a*a));e+=(o.kind==="low"?-o.hPa:o.hPa)*i}return Rt.fronts.length?(((Nn==null?void 0:Nn.shift)!==qo||Nn.of!==Rt)&&(Nn={sampler:new bn(Rt),shift:qo,of:Rt}),e+Nn.sampler.coldWeight(n,t)/100):e}function Q1(n,t,e,a,o,r=Gt()){const{nx:i,ny:s,nz:l,lv:c}=n,h=i*s,u=Math.max(1,i-1),d=Math.max(1,s-1),p=new bn(r),f=vn(l),y=Array.from({length:l},(m,g)=>Xt(a[g])),x=Array.from({length:l},(m,g)=>mn(t[g],e[g],a[g])),w=p.levels(c);for(let m=w;m<l;m++){const g=t[m]*y[m];o.theta.fill(t[m],m*h,(m+1)*h),o.qv.fill(Math.min(e[m],Pt(g,a[m])*x[m]),m*h,(m+1)*h),o.du.fill(0,m*h,(m+1)*h),o.dv.fill(0,m*h,(m+1)*h)}o.lift.fill(0);for(let m=0;m<s&&w>0;m++)for(let g=0;g<i;g++){const v=g+m*i;p.column(g/u,m/d,c,f),o.lift[v]=f.lift;for(let b=0;b<w;b++){const k=v+b*h,M=t[b]+f.heldTheta[b];o.theta[k]=M,o.du[k]=f.du[b],o.dv[k]=f.dv[b];const q=e[b]*f.heldScale[b],z=M*y[b];o.qv[k]=Fi(q,z,a[b],.98)?Math.max(0,q):Math.min(Math.max(0,q),Pt(z,a[b])*x[b])}}}function Yi(n,t,e,a,o){const{nx:r,ny:i,nz:s}=n;for(let l=0;l<s;l++){const c=l*r*i;for(let h=0;h<i;h++){const u=c+h*r,d=n.uIdx(0,h,l);for(let p=0;p<=r;p++)a[d+p]=.5*(t[u+Math.max(0,p-1)]+t[u+Math.min(r-1,p)])}for(let h=0;h<=i;h++){const u=c+Math.max(0,h-1)*r,d=c+Math.min(i-1,h)*r,p=n.vIdx(0,h,l);for(let f=0;f<r;f++)o[p+f]=.5*(e[u+f]+e[d+f])}}}function Z1(n,t,e){$i(e),ma.set(n.lv,t.u0,t.v0);const{nx:a,ny:o,nz:r,lv:i}=n,s=Math.max(1,a-1),l=Math.max(1,o-1),c=a*o,h=new bn(Rt),u=vn(r),d=Array.from({length:r},(w,m)=>mn(t.theta0[m],t.qv0[m],t.p0[m])),p=new Float32Array(n.n),f=new Float32Array(n.n);for(let w=0;w<o;w++)for(let m=0;m<a;m++){h.column(m/s,w/l,i,u);for(let g=0;g<r;g++){const v=m+w*a+g*c,b=t.theta0[g]+u.dTheta[g];t.theta[v]=b;const k=t.p0[g],M=t.qv0[g]*u.qScale[g],q=Pt(yt(b,k),k)*d[g];t.qv[v]=Math.min(Math.max(0,M),q),p[v]=u.du[g],f[v]=u.dv[g]}}const y=new Float32Array(n.nu),x=new Float32Array(n.nv);Yi(n,p,f,y,x);for(let w=0;w<r;w++){const m=t.u0[w],g=t.v0[w];for(let v=n.uIdx(0,0,w),b=v+(a+1)*o;v<b;v++)t.u[v]=m+y[v];for(let v=n.vIdx(0,0,w),b=v+a*(o+1);v<b;v++)t.v[v]=g+x[v]}t.patternU=y,t.patternV=x}function ec(n){n.uBal&&n.uBal.length===n.u.length?n.uBal.set(n.u):n.uBal=Float32Array.from(n.u),n.vBal&&n.vBal.length===n.v.length?n.vBal.set(n.v):n.vBal=Float32Array.from(n.v)}function ya(n){(!n.uBal||!n.vBal||n.uBal.length!==n.u.length||n.vBal.length!==n.v.length)&&ec(n)}function nc(n,t,e){if(ya(n),t!==0)for(let a=0;a<n.uBal.length;a++)n.uBal[a]+=t;if(e!==0)for(let a=0;a<n.vBal.length;a++)n.vBal[a]+=e}function xa(n){const t=n.n,e=n.nz;return{u:new Float32Array(n.nu),v:new Float32Array(n.nv),w:new Float32Array(n.nw),theta:new Float32Array(t),qv:new Float32Array(t),qc:new Float32Array(t),qr:new Float32Array(t),qi:new Float32Array(t),qs:new Float32Array(t),qg:new Float32Array(t),qh:new Float32Array(t),ni:new Float32Array(t),rainAccum:new Float32Array(n.nx*n.ny),snowAccum:new Float32Array(n.nx*n.ny),snowDepth:new Float32Array(n.nx*n.ny),hailAccum:new Float32Array(n.nx*n.ny),precipRate:new Float32Array(n.nx*n.ny),p:new Float32Array(t),theta0:new Float32Array(e),qv0:new Float32Array(e),p0:new Float32Array(e),rho0:new Float32Array(e),rho0w:new Float32Array(e+1),u0:new Float32Array(e),v0:new Float32Array(e)}}const ac=.14;function oc(n,t=ac,e){const a=t*Math.min(n.xExtent,n.yExtent,n.zTop),o=r=>Math.min(1,Math.max(0,r));return{bubbleR:e?Math.max(a,1.5*Math.max(n.dx,n.dy)):a,bubbleH:a*.65,cx:e?o(e.x)*n.xExtent:n.xExtent/2,cy:e?o(e.y)*n.yExtent:n.yExtent/2,cz:Math.min(1400,Math.max(n.lv.even?n.dz*2.5:0,n.zTop*.1))}}function wa(n,t,e,a=oc(n,e.bubbleRadiusFrac,e.bubbleAt)){if(e.bubbleStrength<=0)return;const{nx:o,ny:r,nz:i,dx:s,dy:l,lv:c}=n,{bubbleR:h,bubbleH:u,cx:d,cy:p,cz:f}=a,y=(x,w)=>n.wrap?x-w*Math.round(x/w):x;for(let x=0;x<i;x++){const w=c.zc[x];for(let m=0;m<r;m++){const g=(m+.5)*l;for(let v=0;v<o;v++){const b=(v+.5)*s,k=y(b-d,n.xExtent)/h,M=y(g-p,n.yExtent)/h,q=(w-f)/u,z=k*k+M*M+q*q;if(z>=1)continue;const A=n.idx(v,m,x),C=Math.cos(.5*Math.PI*Math.sqrt(z)),S=C*C;let T=t.theta[A]+e.bubbleStrength*S;const j=Pt(yt(T,t.p0[x]),t.p0[x]),E=.0015*S*Math.max(.4,e.bubbleStrength/3),F=Math.max(t.qv[A],j*(1.01+.04*S));t.theta[A]=T,t.qv[A]=Math.max(0,F),t.qc[A]=Math.max(t.qc[A],E);const _=2.5*S,B=n.wIdx(v,m,x),R=n.wIdx(v,m,x+1);t.w[B]=Math.max(t.w[B],_*.5),t.w[R]=Math.max(t.w[R],_*.5)}}}for(let x=0;x<r;x++)for(let w=0;w<o;w++)t.w[n.wIdx(w,x,0)]=0,t.w[n.wIdx(w,x,i)]=0}function Ki(n,t,e,a){const{nx:o,ny:r,nz:i}=n;for(let s=0;s<i;s++){const l=n.lv.zc[s],c=xo(t,l),h=cl(c),u=_i(c.T,c.p);e.theta0[s]=u,e.qv0[s]=h,e.p0[s]=c.p,e.rho0[s]=c.p/(287.05*c.T),e.u0[s]=c.u,e.v0[s]=c.v}e.rho0w[0]=e.rho0[0],e.rho0w[i]=e.rho0[i-1];for(let s=1;s<i;s++)e.rho0w[s]=.5*(e.rho0[s-1]+e.rho0[s]);for(let s=0;s<i;s++)for(let l=0;l<r;l++)for(let c=0;c<o;c++){const h=n.idx(c,l,s);e.theta[h]=e.theta0[s],e.qv[h]=e.qv0[s],e.qc[h]=0,e.qr[h]=0,e.qi[h]=0,e.qs[h]=0,e.qg[h]=0,e.qh[h]=0,e.ni[h]=0,e.p[h]=0}for(let s=0;s<i;s++){for(let l=0;l<r;l++)for(let c=0;c<=o;c++)e.u[n.uIdx(c,l,s)]=e.u0[s];for(let l=0;l<=r;l++)for(let c=0;c<o;c++)e.v[n.vIdx(c,l,s)]=e.v0[s]}e.w.fill(0),Z1(n,e,a.synoptic),ec(e),e.rainAccum.fill(0),e.snowAccum.fill(0),e.snowDepth.fill(0),e.t2m=void 0,e.wind10=void 0,e.shf=void 0,e.lhf=void 0,e.hailAccum.fill(0),e.hailLying=void 0,e.precipRate.fill(0),a.bubbleStrength>0&&wa(n,e,a)}const ic={enabled:!0,latitudeDeg:-34,month:11,solarHour:15,diurnalSpeed:1};function tf(n,t,e){return((n+t*e/3600)%24+24)%24}const ga=Math.PI/180,ef=[15,45,74,105,135,166,196,227,258,288,319,349];function rc(n){return ef[Math.min(12,Math.max(1,Math.round(n)))-1]}function sc(n){return 23.45*ga*Math.sin((284+rc(n))/365*2*Math.PI)}function nf(n,t,e){const a=n*ga,o=sc(t),i=((e%24+24)%24-12)*15*ga;return Math.sin(a)*Math.sin(o)+Math.cos(a)*Math.cos(o)*Math.cos(i)}const So=6371e3;function Co(n){const t=n.latitudeDeg*ga,e=sc(n.month),a=(n.solarHour-12)*15*ga;return{east:-Math.sin(a)*Math.cos(e),north:Math.sin(e)*Math.cos(t)-Math.cos(e)*Math.sin(t)*Math.cos(a),up:Math.sin(t)*Math.sin(e)+Math.cos(t)*Math.cos(e)*Math.cos(a)}}function lc(n,t,e,a){const o=Math.sqrt(t*t+e*e);if(o<1)return a.east=n.east,a.north=n.north,a.up=n.up,a;const r=Math.cos(o/So),i=Math.sin(o/So),{east:s,north:l,up:c}=n,h=t/o,u=e/o,d=s*h+l*u,p=d*r-c*i-d;return a.up=c*r+d*i,a.east=s+p*h,a.north=l+p*u,a}function Gn(n,t=0,e=0){const a=n.nx*n.ny,o={x:new Float32Array(a),y:new Float32Array(a)};if(n.wrap)return o;for(let r=0;r<a;r++){const i=r%n.nx;o.x[r]=(i+.5)*n.dx-n.xExtent/2+t,o.y[r]=((r-i)/n.nx+.5)*n.dy-n.yExtent/2+e}return o}function va(n,t){const e=Co(n),a={east:0,north:0,up:0};return o=>Math.max(0,lc(e,t.x[o],t.y[o],a).up)}let jo=Math.random()*1e9|0||1;function af(n){jo=Math.random()*1e9|0,jo||(jo=1)}function To(n,t){let e=Math.imul(n,374761393)+Math.imul(t,668265263)+Math.imul(jo,2246822519);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295}function of(n,t){const e=Math.floor(n),a=Math.floor(t),o=n-e,r=t-a,i=o*o*(3-2*o),s=r*r*(3-2*r),l=To(e,a),c=To(e+1,a),h=To(e,a+1),u=To(e+1,a+1),d=l+(c-l)*i,p=h+(u-h)*i;return d+(p-d)*s}function Po(n,t,e=!0,a){const o=new Float32Array(n*t),r=Math.max(0,Math.min(.25,ct().heatingNoiseAmp)),i=Math.max(3,Math.round(Math.min(n,t)/10)),s=Math.max(1,n-1),l=Math.max(1,t-1);for(let c=0;c<t;c++){const h=c*n,u=c/l,d=c/i;for(let p=0;p<n;p++){const f=r>0?1+(of(p/i,d)*2-1)*r:1,y=Math.max(.75,Math.min(1.25,f)),x=a&&a.length===n*t?a[h+p]:-1;if(x>=0){const g=x>1?1:x;o[h+p]=y*(1-g)+.08*g;continue}if(!e){o[h+p]=y;continue}const w=p/s,m=Math.min(1,Math.max(0,(w-.7)/.1))*Math.min(1,Math.max(0,(.3-u)/.1));o[h+p]=y*(1-m)+.08*m}}return o}function rf(n){const t=(n%24+24)%24,e=Math.min(86399,Math.floor(t*3600+1e-6)),a=Math.floor(e/3600),o=Math.floor(e%3600/60),r=e%60;return`${String(a).padStart(2,"0")}:${String(o).padStart(2,"0")}:${String(r).padStart(2,"0")}`}function cc(n){const t=nf(n.latitudeDeg,n.month,n.solarHour),e=Math.max(0,t),a=e>.02;return{cosZ:t,isDay:a,sunFrac:e,clock:rf(n.solarHour),label:a?"day":"night"}}function hc(n,t,e){return tf(n,t,e)}const Qi=.4,uc=9.81;function dc(n){if(n>=0)return-5*Math.min(n,1);const t=Math.pow(1-16*n,.25);return 2*Math.log((1+t)/2)+Math.log((1+t*t)/2)-2*Math.atan(t)+Math.PI/2}function fc(n){return n>=0?-5*Math.min(n,1):2*Math.log((1+Math.sqrt(1-16*n))/2)}function Zi(n,t,e){const a=Math.max(0,Math.min(n.nz-1,n.lv.levelOf(e))),o=Math.min(n.nz-2,Math.floor(a)),r=a-o;return{th:t.theta0[o]+(t.theta0[o+1]-t.theta0[o])*r,qv:t.qv0[o]+(t.qv0[o+1]-t.qv0[o])*r,p:t.p0[o]*Math.pow(t.p0[o+1]/t.p0[o],r)}}function mc(n,t,e,a){if(a===0)return{th:0,qv:0,p:1};const o=Zi(n,t,n.lv.zc[e]-a);return{th:o.th-t.theta0[e],qv:o.qv-t.qv0[e],p:o.p/t.p0[e]}}function sf(n,t,e){const o=new Float64Array(Math.max(t,e)),r=(i,s,l)=>{let c=0;for(let h=0;h<l;h++)o[h]=n[i+h*s];for(let h=0;h<Math.min(3,l);h++)c+=o[h];for(let h=0;h<l;h++)h+3<l&&(c+=o[h+3]),h-3>0&&(c-=o[h-3-1]),n[i+h*s]=c/7};for(let i=0;i<2;i++){for(let s=0;s<e;s++)r(t*s,1,t);for(let s=0;s<t;s++)r(s,t,e)}}function tr(n,t,e,a,o){if(!a||!o)return()=>0;const{nx:r,ny:i,nz:s,lv:l}=n,c=r*i,h=new Float32Array(c),u=new Float32Array(c),d=new Float32Array(c),p=new Float32Array(c);let f=0;for(let y=0;y<c;y++)f=Math.max(f,a[y]);for(let y=0;y<=Math.min(f,s-2);y++){d.fill(0),p.fill(0);let x=4*(e[y+1]-e[y]),w=4;const m=(v,b)=>{if(a[v]+a[b]!==2*y+1||Math.abs(a[v]-a[b])!==1)return;const[k,M]=a[v]===y?[v,b]:[b,v],q=t[M+c*(y+1)]-t[k+c*y];d[v]+=q,p[v]++,x+=q,w++};for(let v=0;v<i;v++)for(let b=0;b<r;b++){const k=b+r*v;b+1<r&&m(k,k+1),v+1<i&&m(k,k+r)}if(w>4)for(const v of[d,p])sf(v,r,i);const g=x/w;for(let v=0;v<c;v++)a[v]!==y&&a[v]!==y+1||((a[v]===y?h:u)[v]=.5*(d[v]+.02*g)/(p[v]+.02))}return y=>{const x=Math.min(s-1,a[y]),w=x>0?l.zc[x-1]:0,m=Math.min(1,Math.max(0,(o[y]-w)/(l.zc[x]-w)));return h[y]*m-u[y]*(1-m)}}function we(n,t){const{nx:e,nz:a,lv:o}=n,{height:r}=Ii(e*n.ny),i=r?Uint16Array.from({length:e*n.ny},(h,u)=>nt(e,u%e,Math.floor(u/e))):null,s=tr(n,t.theta,t.theta0,i,r),l=tr(n,t.qv,t.qv0,i,r),c={T:0,qv:0,p:0};return(h,u)=>{const d=Math.min(a-1,nt(e,h,u)),p=n.idx(h,u,d);let f=t.theta[p];if(c.qv=Math.max(0,t.qv[p]),c.p=t.p0[d],r){const y=h+u*e;f+=s(y),c.qv=Math.max(0,c.qv+l(y)),c.p*=mc(n,t,d,o.zf[d]-r[y]).p}return c.T=yt(f,c.p),c}}function pc(n,t,e,a,o=0,r=0,i){var d,p,f,y;const{nx:s,ny:l,nz:c}=n,h=s*l,u=tr(n,t.theta,t.theta0,a,i);((d=t.t2m)==null?void 0:d.length)!==h&&(t.t2m=new Float32Array(h)),((p=t.wind10)==null?void 0:p.length)!==h&&(t.wind10=new Float32Array(h)),((f=t.shf)==null?void 0:f.length)!==h&&(t.shf=new Float32Array(h)),((y=t.lhf)==null?void 0:y.length)!==h&&(t.lhf=new Float32Array(h));for(let x=0;x<l;x++)for(let w=0;w<s;w++){const m=w+x*s,g=a?Math.min(c-1,a[m]):0,v=.5*n.lv.h[g],b=u(m),k=t.theta[m+g*h]+b,M=t.p0[g]+t.rho0[g]*uc*(i?Math.max(0,n.lv.zc[g]-i[m]):v),q=Xt(M),{ts:z,sh:A,lh:C,cdU:S}=e(m);t.shf[m]=A,t.lhf[m]=C;const T=Math.max(.1,Math.hypot(n.uCenter(t.u,w,x,g)+o,n.vCenter(t.v,w,x,g)+r)),j=Math.max(.02,Math.sqrt(Math.max(0,S)*T)),E=A/(t.rho0[g]*ot),F=-Qi*uc*E/(k*j**3),_=z/q,B=-E/(Qi*j)*(Math.log(v/2)-fc(v*F)+fc(2*F)),R=Math.min(Math.max(k-B,Math.min(k,_)),Math.max(k,_));t.t2m[m]=R*q;const L=v>10?j/Qi*(Math.log(v/10)-dc(v*F)+dc(10*F)):0;t.wind10[m]=Math.min(T,Math.max(.2*T,T-L))}}const ba=5670374e-14,yc=.97,Ke=.4,lf=2*Math.PI/86400,cf=2*Math.sqrt(Math.PI/86400),hf=418e4,xc=30,wc=4,uf=40,df=300,gc=600,ge=64,er=4500,ff=334e3,mf=100;function vc(n){return .2+.8*$t(n,0,1)}function bc(n){return .2+.8*$t(n,0,1)}function $t(n,t,e){return n<t?t:n>e?e:n}function pf(n){return 1+.033*Math.cos(2*Math.PI*rc(n)/365)}function yf(n){return $t(.1+.5*Math.exp(-Math.max(n,0)/.15),0,1)}const Vt={dir:{east:0,north:0,up:0},mu:0,diffuse:0,lw:1};function Mc(n,t,e){Vt.mu=lc(n.sun,t,e,Vt.dir).up,Vt.diffuse=yf(Vt.mu),Vt.lw=Vt.mu<.02?n.lwNight:1}function nr(n,t=!1){const e=ct(),a=zt(),o=a.enableBowenSplit?1:0;return{sun:Co(n),swTop:1098*pf(n.month)*e.swHeating,swDepth:.057*(e.airMassSoft/.12),lwLand:e.lwLandCooling,lwWater:e.lwWaterCooling,lwNight:a.enableNightCooling?e.nightCoolBoost:0,evapLand:o*e.evaporativeLand*(a.enableSoilMoisture?e.soilMoistureFlux:1),evapVeg:e.vegMoistureFlux,evapWater:o*e.evaporativeWater,waterExch:a.enableSST?e.sstTau:0,albLand:e.landAlbedo/.18,albWater:e.waterAlbedo/.06,slope:a.enableSlopeAspect?$t(e.slopeAspectGain,0,2):0,roughVeg:e.roughnessVeg,drag:a.enableTerrainDrag?e.terrainDrag:0,mix:e.heatDepth*e.vertMixing,landWater:a.enableLandWaterContrast,pace:(t?1:Math.max(1,n.diurnalSpeed))*Math.max(.2,e.radiationPace)}}function xf(n){return .037/(1.1*Math.pow(Math.max(n,0),1.4)+.15)}function kc(n,t,e,a){if(n<0)return 1-a*5*n/(1+75*t*Math.sqrt(-n*e));const r=Math.sqrt(1+n);return a>2.5?1/(1+10*n*r):1/(1+10*n/r)}function wf(n,t){const e=()=>new Float32Array(n);return{ts:e(),t2:e(),soil:e(),rain:e(),sh:e(),lh:e(),rnet:e(),swDown:e(),zi:e(),cdU:e(),km:new Float32Array(n*t)}}function qc(n,t,e,a,o,r,i,s,l,c,h,u){const d=e/n.exS,p=Pt(e,n.ps),f=r*(1+.608*i),y=s>0?Math.cbrt(Nt/r*s*Math.max(l,100)/(n.rho*ot)):0,x=Math.max(.25,n.wind2+1.44*y*y),w=Math.sqrt(x),m=n.water?1:o,g=d*(1+.608*(i+m*Math.max(0,p-i))),v=$t(Nt*n.z1*(f-g)/(f*x),-20,10),b=Math.log(n.z1/n.z0),k=Math.log(n.z1/n.z0h),M=Ke*Ke/(b*b),q=Ke*Ke/(b*k),z=M*kc(v,M,n.z1/n.z0,2)*w;let A=Math.max(5e-4,q*kc(v,q,n.z1/n.z0h,3)*w);n.water&&(A*=t.waterExch),A=A/(1+A*h);let C;if(n.water||p<i)C=A;else{const I=.5*(1-Math.cos(Math.PI*Math.min(1,o/.75))),G=70/(Math.max(.02,n.sw/(n.sw+150))*$t(o/.6,.02,1));C=A*((1-n.veg)*I+n.veg*t.evapVeg/(1+A*G))}C=Math.min(A,C*n.evap);const S=n.rho*ot*n.exS*A,T=n.rho*C,j=S*(d-r),E=T*(p-i),F=S/n.exS,_=T*p*Dt/(te*e*e),B=yc*ba*e*e*e*e,R=n.sw*(1-n.albedo)+n.lwScale*(yc*n.lwClear-B),L=-4*n.lwScale*B/e,O=R-j-Dt*E,N=L-F-Dt*_;let U=c*(n.ct*O-n.omega*(e-a))/(1+c*(n.omega-n.ct*N));if(u.melt=0,n.snow>0&&e+U>273.15){const I=Math.max(0,273.15-e);U>I&&(u.melt=Math.max(0,(U-I)/n.ct),U=I)}u.ts=e+U,u.h=j+F*U,u.e=E+_*U,u.rnet=R+L*U,u.cdU=z,u.chU=A}const Ht={h:0,e:0,cdU:0,chU:0,rnet:0,ts:0,melt:0},zc=[],Ac=[];function ar(n,t){return zc[n]!==t&&(zc[n]=t,Ac[n]=Xt(t)),Ac[n]}function Sc(n,t,e,a,o,r,i,s,l,c){let h=0,u=0,d=1,p=!1;for(let m=e;m<a;m++){const g=t+m*o,v=n.qc[g],b=n.qi[g]+.5*n.qs[g];if(v+b<1e-6)continue;p=!0;const k=n.rho0[m]*r[m]*1e3;h+=(.15*v+.055*b)*k;const M=1-Math.exp(-(.158*v+.05*b)*k),q=n.theta[g]*ar(m,n.p0[m]),z=or(n.qv[g],n.p0[m],q);if(u+=d*M*(1-z)*ba*q*q*q*q,l>0){const A=.2*d*M*ba*(s**4-q**4)*i.lwLand*Vt.lw;n.theta[g]+=$t(A*l*1e3/(k*ot*(q/n.theta[g])),-.5,.5)}d*=1-M}const f=Math.max(Vt.mu,.05);if(c.trans=1/(1+.1125*h),c.beam=Math.min(1,Math.exp(-h/f)/c.trans),c.lwCloud=u,!p||l<=0)return;const y=Vt.mu>.005?i.swTop*Vt.mu*Math.exp(-i.swDepth/Vt.mu):0,x=.1*(1-c.trans)*y;let w=1;for(let m=a-1;m>=e;m--){const g=t+m*o,v=n.qc[g],b=n.qi[g]+.5*n.qs[g];if(v+b<1e-6)continue;const k=n.rho0[m]*r[m]*1e3,M=1-Math.exp(-(.158*v+.05*b)*k);if(M<1e-4)continue;const q=ar(m,n.p0[m]),z=n.theta[g]*q,A=or(n.qv[g],n.p0[m],z),C=ba*z*z*z*z,S=w*M*((A-1)*C*i.lwLand*Vt.lw+x);n.theta[g]+=$t(S*l/(n.rho0[m]*ot*r[m]*q),-1.5,1.5),w*=1-M}}function or(n,t,e){const a=Math.max(n,0)*t/(.622+Math.max(n,0));return $t(1.24*Math.pow(a/100/e,1/7),.3,.98)}const Ma={trans:1,beam:1,lwCloud:0},oe={};function Cc(n,t,e){return e.landWater?n.kind?n.kind[t]>=.5:n.landMask[t]<.2:!1}const jc=new WeakMap;function Tc(n,t){if(t.place)return t.place;let e=jc.get(n);return e||jc.set(n,e=Gn(n)),e}function Pc(n,t,e,a,o,r,i,s,l){const{nx:c,ny:h,dx:u,dy:d,lv:p}=n,f=oe,y=n.idx(r,i,s),x=e.kind?e.kind[o]:2;f.water=Cc(e,o,a),f.veg=f.water?0:bc(e.veg?e.veg[o]:0);const w=e.height?e.height[o]:0;f.z1=.5*p.h[s];const m=w>0?$t(w-p.zf[s],-f.z1,f.z1):0;if(f.off=m*Math.max(0,t.theta[y+c*h]-t.theta[y])/p.hw[s+1],f.ex1=ar(s,t.p0[s]),f.exS=f.ex1+Nt*Math.max(0,p.zc[s]-w)/(ot*t.theta[y]),f.ps=Ie*Math.pow(f.exS,ot/le),f.rho=f.ps/(le*t.theta[y]*f.exS),f.water){f.z0=2e-4,f.z0h=1e-4;const C=x<1.5?wc:xc;f.ct=1/(hf*C),f.omega=0,f.snow=0}else{f.z0=Math.min(zl(0,f.veg*a.roughVeg),.2*f.z1),f.z0h=.1*f.z0;const C=700+1300*l;f.ct=cf/C*(1-f.veg)+12e-6*f.veg,f.omega=lf,f.snow=t.snowDepth[o]>.002?t.snowDepth[o]:0}const g=Vt.mu,v=g>.005?a.swTop*g*Math.exp(-a.swDepth*(f.ps/Ie)/g):0,b=(1-Vt.diffuse)*Ma.beam;if(f.slopeBeam=1,a.slope>0&&e.height&&g>.01){const C=e.height,S=(F,_)=>C[n.nearI(F)+c*n.nearJ(_)],T=(S(r+1,i)-S(r-1,i))/(2*u),j=(S(r,i+1)-S(r,i-1))/(2*d),E=Math.max(0,g-Vt.dir.east*T-Vt.dir.north*j);f.slopeBeam=$t(1+a.slope*(E/Math.max(g,.05)-1),0,4)}let k;f.water?k=a.albWater*(b*xf(g)+(1-b)*.06):(k=a.albLand*Ni(0,l,f.veg),f.snow>0&&(k+=(.8-k)*Math.min(1,f.snow/.05)*(1-.6*f.veg))),f.albedo=$t(k,.02,.9),f.sw=v*Ma.trans*(1-b+b*f.slopeBeam),f.water||(f.sw*=$t(e.landMask[o],.75,1.25));const M=t.theta[y]*f.exS,q=or(t.qv[y],f.ps,M);f.lwClear=q*ba*M*M*M*M+Ma.lwCloud,f.lwScale=(f.water?a.lwWater:a.lwLand)*Vt.lw,f.evap=f.water?a.evapWater:a.evapLand;const z=.5*(t.u[n.uIdx(r,i,s)]+t.u[n.uIdx(r+1,i,s)])+(e.frameU??0),A=.5*(t.v[n.vIdx(r,i,s)]+t.v[n.vIdx(r,i+1,s)])+(e.frameV??0);f.wind2=z*z+A*A}function Fc(n,t,e){const{nx:a,ny:o,nz:r,lv:i}=n,s=wf(a*o,n.nz),l=nr(e.radiation,e.sunHeld),c=Tc(n,e);s.rain.set(t.rainAccum);for(let h=0;h<o;h++)for(let u=0;u<a;u++){const d=u+h*a,p=e.openK?Math.min(r-1,e.openK[d]):0;s.soil[d]=vc(e.soil?e.soil[d]:0),s.zi[d]=500,Mc(l,c.x[d],c.y[d]),Sc(t,d,p,r,a*o,i.h,l,290,0,Ma),Pc(n,t,e,l,d,u,h,p,s.soil[d]);const f=n.idx(u,h,p),y=t.theta[f]*oe.exS;if(oe.water){s.ts[d]=s.t2[d]=e.waterTemp&&e.kind?e.waterTemp[d]+273.15:y;continue}let x=y,w=0;for(let m=0;m<20;m++)qc(oe,l,x,y,s.soil[d],t.theta[f]+oe.off,t.qv[f],w,500,1800*l.pace,0,Ht),x=.5*(x+Ht.ts),w=Ht.h;s.ts[d]=x,s.t2[d]=y,s.sh[d]=w}return s}const Qe=new Float64Array(ge),Ne=new Float64Array(ge),ve=new Float64Array(ge),Yt=new Float64Array(ge),Mn=new Float64Array(ge);function gf(n,t){const e=n/Math.max(t,50),a=e*e,o=Math.cbrt(a);return $t((a+.07*o)/(a+.142*o+.071),0,1)}function vf(n,t,e,a,o,r,i,s,l,c,h,u,d,p){const{nx:f,ny:y,nz:x,lv:w}=n,m=Math.min(x-o,ge,Math.ceil(w.span(o,er))+1);if(m<2)return h;const g=e+a*f,v=f*y,b=_=>{const B=g+(o+_)*v;return t.theta[B]*(1+.608*t.qv[B])},k=_=>h+w.zc[o+_]-w.zc[o],M=t.theta[g+o*v],q=r/(s*ot)+.608*M*i/s,z=Math.pow(l*c,1.5),A=b(0);let C=0;if(q>0){const _=Math.cbrt(z+.6*(Nt/A)*q*1e3);C=$t(6.5*q/Math.max(_,.1),.05,2)}const S=A+C;let T=k(m-1),j=A;for(let _=1;_<m;_++){const B=b(_);if(B>S){const R=$t((S-j)/Math.max(1e-6,B-j),0,1);T=k(_-1)+R*w.hw[o+_];break}j=B}T=Math.max(T,h);const E=gf(Math.min(n.dx,n.dy),T),F=q>0?Nt/A*q*T:0;Qe[0]=0;for(let _=0;_<m;_++){const B=g+(o+_)*v;if(Yt[_]=t.theta[B],Mn[_]=t.qv[B],_===m-1){ve[_]=0;break}const R=o+_,L=k(_)+.5*w.h[R],O=w.hw[R+1];let N=0;if(L<T){const X=Math.cbrt(z+8*Ke*F*(L/T)),$=1-L/T;N=Ke*X*L*$*$*E}const U=.5*(t.u[n.uIdx(e,a,R+1)]+t.u[n.uIdx(e+1,a,R+1)]-t.u[n.uIdx(e,a,R)]-t.u[n.uIdx(e+1,a,R)])/O,I=.5*(t.v[n.vIdx(e,a,R+1)]+t.v[n.vIdx(e,a+1,R+1)]-t.v[n.vIdx(e,a,R)]-t.v[n.vIdx(e,a+1,R)])/O,D=U*U+I*I,G=Nt/A*(b(_+1)-b(_))/O,J=Ke*L/(1+Ke*L/100);let Y=0;if(G<0)Y=J*J*Math.sqrt(D-16*G)*E;else if(D>0&&G<.25*D){const X=1-G/(.25*D);Y=J*J*Math.sqrt(D)*X*X}N=Math.min(1e3,Math.max(N,Y)*d)+.1,p[B]=N;const W=t.rho0w[R+1]*N*u/O;ve[_]=W/(t.rho0[R]*w.h[R]),Qe[_+1]=W/(t.rho0[R+1]*w.h[R+1])}for(let _=0;_<m;_++)if(Ne[_]=1+Qe[_]+ve[_],_>0){const B=Qe[_]/Ne[_-1];Ne[_]-=B*ve[_-1],Yt[_]+=B*Yt[_-1],Mn[_]+=B*Mn[_-1]}for(let _=m-1;_>=0;_--){_<m-1&&(Yt[_]+=ve[_]*Yt[_+1],Mn[_]+=ve[_]*Mn[_+1]),Yt[_]/=Ne[_],Mn[_]/=Ne[_];const B=g+(o+_)*v;t.theta[B]=Yt[_],t.qv[B]=Math.max(0,Mn[_])}return T}function bf(n,t,e,a,o){if(e<=0)return;const{nx:r,ny:i,nz:s,lv:l}=n,c=Tc(n,a),h=Math.max(1,Math.ceil(e/df)),u=e/h;for(let d=0;d<h;d++){const p=nr(a.sunHeld?a.radiation:{...a.radiation,solarHour:a.radiation.solarHour+d*u*a.radiation.diurnalSpeed/3600},a.sunHeld);for(let f=0;f<i;f++)for(let y=0;y<r;y++){const x=y+f*r,w=a.openK?Math.min(s-1,a.openK[x]):0,m=n.idx(y,f,w);Mc(p,c.x[x],c.y[x]),Sc(t,x,w,s,r*i,l.h,p,o.ts[x],u,Ma);const g=t.rho0[w]*l.h[w],v=Math.max(0,t.rainAccum[x]-o.rain[x]);o.rain[x]=t.rainAccum[x];const b=u*(Cc(a,x,p)?1:p.pace),k=Math.max(1,Math.ceil(b/gc)),M=b/k;for(let q=0;q<k;q++){const z=o.soil[x];Pc(n,t,a,p,x,y,f,w,z),qc(oe,p,o.ts[x],o.t2[x],z,t.theta[m]+oe.off,t.qv[m],o.sh[x],o.zi[x],M,M/l.h[w],Ht),oe.water||(o.t2[x]+=(o.ts[x]-o.t2[x])*M/86400,o.soil[x]=$t(z+(v/k-Ht.e*M)/uf,0,1),Ht.melt>0&&(t.snowDepth[x]=Math.max(0,t.snowDepth[x]-Ht.melt/(ff*mf)))),o.ts[x]=Ht.ts,o.sh[x]=Ht.h,o.lh[x]=Dt*Ht.e,o.rnet[x]=Ht.rnet,o.swDown[x]=oe.sw,o.cdU[x]=Ht.cdU*p.drag,t.theta[m]+=Ht.h*M/(ot*g*oe.ex1),t.qv[m]=Math.max(0,t.qv[m]+Ht.e*M/g),o.zi[x]=vf(n,t,y,f,w,Ht.h,Ht.e,oe.rho,Ht.cdU,Math.sqrt(oe.wind2),oe.z1,M,p.mix,o.km)}}}Mf(n,t,e,a,o),pc(n,t,d=>({ts:o.ts[d],sh:o.sh[d],lh:o.lh[d],cdU:o.cdU[d]}),a.openK,a.frameU??0,a.frameV??0,a.height)}function Mf(n,t,e,a,o){const{nx:r,ny:i}=n;for(let s=0;s<i;s++)for(let l=0;l<=r;l++)Ec(n,t,t.u,n.uIdx(l,s,0),(r+1)*i,n.nearI(l-1)+s*r,n.nearI(l)+s*r,e,a,o,a.frameU??0);for(let s=0;s<=i;s++)for(let l=0;l<r;l++)Ec(n,t,t.v,n.vIdx(l,s,0),r*(i+1),l+n.nearJ(s-1)*r,l+n.nearJ(s)*r,e,a,o,a.frameV??0)}function Ec(n,t,e,a,o,r,i,s,l,c,h){const{nx:u,ny:d,nz:p,lv:f}=n,y=u*d,x=v=>l.openK?Math.min(p-1,l.openK[v]):0,w=Math.max(x(r),x(i)),m=Math.min(p-w,ge,Math.ceil(f.span(w,er))+1),g=.5*(c.cdU[r]+c.cdU[i])*s/f.h[w];Qe[0]=0;for(let v=0;v<m;v++){const b=w+v;if(Yt[v]=e[a+b*o],ve[v]=0,v===m-1)break;const k=.5*(c.km[r+b*y]+c.km[i+b*y]),M=t.rho0w[b+1]*k*s/f.hw[b+1];ve[v]=M/(t.rho0[b]*f.h[b]),Qe[v+1]=M/(t.rho0[b+1]*f.h[b+1])}Yt[0]-=g*h;for(let v=0;v<m;v++)if(Ne[v]=1+Qe[v]+ve[v]+(v===0?g:0),v>0){const b=Qe[v]/Ne[v-1];Ne[v]-=b*ve[v-1],Yt[v]+=b*Yt[v-1]}for(let v=m-1;v>=0;v--)v<m-1&&(Yt[v]+=ve[v]*Yt[v+1]),Yt[v]/=Ne[v],e[a+(w+v)*o]=Yt[v]}function ka(n){return!!n.bubbleAt&&!!n.surface}function ir(n,t,e){const a=oc(n,t.bubbleRadiusFrac,t.bubbleAt);if(t.bubbleAt&&e){const o=Math.min(n.nx-1,Math.floor(a.cx/n.dx)),r=Math.min(n.ny-1,Math.floor(a.cy/n.dy));a.cz=Math.min(n.zTop-n.dz,a.cz+e[o+r*n.nx])}return a}function qa(n,t,e,a=!1){if(!e)return;const{nx:o,ny:r}=n,i=(s,l,c,h)=>{if(h===0)return;const u=a?0:s[l+c*h];for(let d=0;d<h;d++)s[l+c*d]=u};for(let s=0;s<r;s++)for(let l=0;l<=o;l++)i(t.u,l+(o+1)*s,(o+1)*r,Math.max(e[n.nearI(l-1)+o*s],e[n.nearI(l)+o*s]));for(let s=0;s<=r;s++)for(let l=0;l<o;l++)i(t.v,l+o*s,o*(r+1),Math.max(e[l+o*n.nearJ(s-1)],e[l+o*n.nearJ(s)]));for(let s=0;s<o*r;s++)i(t.w,s,o*r,e[s]);kn(n,t.u,t.v)}function Fo(n,t,e,a=!1){if(!e||!zt().enableBuriedReset)return;const o=n.nx*n.ny,r=[t.qc,t.qr,t.qi,t.qs,t.qg,t.qh,t.ni];for(let i=0;i<o;i++){const s=e[i];if(s===0)continue;const l=i+s*o,c=a?0:t.theta[l]-t.theta0[s],h=a?0:t.qv[l]-t.qv0[s];for(let u=0;u<s;u++){const d=i+u*o;for(const p of r)p[d]=a?0:p[l];t.theta[d]=t.theta0[u]+c,t.qv[d]=Math.max(0,t.qv0[u]+h)}}}function _c(n){return((zt().enableSlopeWinds?ct().slopeWind:0)-1)*9.81*.5*n}function kf(n){const t=ct(),e=zt();return[e.enableOrographic?t.orographicLift:0,e.enableLeeWaves?Math.max(1,Math.min(6,Math.round(4*t.leeWaveDepth))):0,.85/Math.max(.5,t.leeWaveDepth),Sl(n,Cl/Math.max(.3,t.terrainTau)),_c(n),e.enableBuriedReset?1:0]}const rr=8;function qf(n,t,e){var i,s,l,c,h;const a=n.nx*n.ny,o=new Float32Array(rr*a),r=Array.from({length:n.nz},(u,d)=>Math.min(n.nz-d,ge,Math.ceil(n.lv.span(d,er))+1)+256*Math.max(2,Math.ceil(n.lv.span(d,1500))));for(let u=0;u<a;u++){const d=((i=e==null?void 0:e.openK)==null?void 0:i[u])??0,p=rr*u;o[p]=t[u],o[p+1]=d,o[p+2]=((s=e==null?void 0:e.height)==null?void 0:s[u])??0,o[p+3]=((l=e==null?void 0:e.kind)==null?void 0:l[u])??-1,o[p+4]=e!=null&&e.kind&&e.temp?e.temp[u]+273.15:0,o[p+5]=vc(((c=e==null?void 0:e.soil)==null?void 0:c[u])??0),o[p+6]=bc(((h=e==null?void 0:e.veg)==null?void 0:h[u])??0),o[p+7]=r[d]}return o}const jt=n=>`
@group(1) @binding(${n}) var<storage, read> land: array<vec4<f32>>;
/** Lowest open layer of a column. */
fn floorAt(c: i32) -> i32 { return i32(land[2 * c].y); }
`,Rc=`
/** Rise of the ground per metre east and north. */
fn slopeAt(i: i32, j: i32) -> vec2<f32> {
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  return vec2<f32>(
    (land[2 * (nearCell(i + 1, nx) + nx * j)].z - land[2 * (nearCell(i - 1, nx) + nx * j)].z) * 0.5 * par.invDx,
    (land[2 * (i + nx * nearCell(j + 1, ny))].z - land[2 * (i + nx * nearCell(j - 1, ny))].z) * 0.5 * par.invDy,
  );
}
`,Bc=`
${Rc}
/** Upward wind of air that follows the ground at layer k. */
fn liftAt(i: i32, j: i32, k: i32) -> f32 {
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let iu = i + (nx + 1) * (j + ny * k);
  let iv = i + nx * (j + (ny + 1) * k);
  return dot(slopeAt(i, j), 0.5 * vec2<f32>(u[iu] + u[iu + 1], v[iv] + v[iv + nx])) * par.lift;
}
/** Layers the ground reaches up into. */
fn waveLayers(aim: f32) -> i32 {
  return max(i32(par.waves), select(0, 1, aim != 0.0));
}
`,zf=n=>`
${n}
@group(1) @binding(0) var<storage, read_write> u: array<f32>;
@group(1) @binding(1) var<storage, read_write> v: array<f32>;
${jt(2)}
@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  if (i <= nx && j < ny) {
    let top = max(floorAt(nearCell(i - 1, nx) + nx * j), floorAt(nearCell(i, nx) + nx * j));
    let at = i + (nx + 1) * j;
    let layer = (nx + 1) * ny;
    for (var k = 0; k < top; k = k + 1) { u[at + layer * k] = u[at + layer * top]; }
  }
  if (i < nx && j <= ny) {
    let top = max(floorAt(i + nx * nearCell(j - 1, ny)), floorAt(i + nx * nearCell(j, ny)));
    let at = i + nx * j;
    let layer = nx * (ny + 1);
    for (var k = 0; k < top; k = k + 1) { v[at + layer * k] = v[at + layer * top]; }
  }
}
`,Af=n=>`
${n}
@group(1) @binding(0) var<storage, read> u: array<f32>;
@group(1) @binding(1) var<storage, read> v: array<f32>;
@group(1) @binding(2) var<storage, read_write> w: array<f32>;
${jt(3)}
${Bc}
@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  if (i >= nx || j >= ny) { return; }
  let c = i + nx * j;
  let k0 = floorAt(c);
  let aim = liftAt(i, j, k0);
  for (var n = 0; n < waveLayers(aim) && k0 + n < i32(par.nz); n = n + 1) {
    let at = c + nx * ny * (k0 + n);
    let fade = exp(-f32(n) * par.decay);
    w[at] = select(w[at] + (aim * fade - w[at]) * par.follow * 0.55 * fade, aim, n == 0);
  }
  // Level ground at the bottom of the model lets nothing through.
  if (k0 == 0 && land[2 * c].z <= 1e-3) { w[c] = 0.0; }
  for (var k = 0; k < k0; k = k + 1) { w[c + nx * ny * k] = w[c + nx * ny * k0]; }
}
`,Sf=n=>`
${n}
@group(1) @binding(0) var<storage, read> u: array<f32>;
@group(1) @binding(1) var<storage, read> v: array<f32>;
@group(1) @binding(2) var<storage, read_write> w: array<f32>;
@group(1) @binding(3) var<storage, read_write> warm: array<vec4<f32>>;
@group(1) @binding(4) var<storage, read_write> cold: array<vec4<f32>>;
@group(1) @binding(5) var<storage, read> colThermo: array<vec4<f32>>;
${jt(6)}
${Bc}
@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  if (i >= nx || j >= ny) { return; }
  let c = i + nx * j;
  let k0 = floorAt(c);
  let low = c + nx * ny * k0;
  let air = warm[low];
  let off = vec2<f32>(air.x - colThermo[k0].w, air.y - colThermo[k0 + nz].x);
  let up = liftAt(i, j, k0);
  if (land[2 * c].z > 1e-3 || k0 > 0) { w[low] = up; }
  for (var k = 0; k < k0; k = k + 1) {
    let at = c + nx * ny * k;
    w[at] = up;
    if (par.buried > 0.5) {
      warm[at] = vec4<f32>(colThermo[k].w + off.x, max(0.0, colThermo[k + nz].x + off.y), air.z, air.w);
      cold[at] = cold[low];
    }
  }
}
`,Cf=n=>`
${n}
@group(1) @binding(0) var<storage, read_write> u: array<f32>;
@group(1) @binding(1) var<storage, read_write> v: array<f32>;
@group(1) @binding(2) var<storage, read> warm: array<vec4<f32>>;
@group(1) @binding(3) var<storage, read> colThermo: array<vec4<f32>>;
${jt(4)}
${Rc}
/** Push east and north from the lowest open cell of a column, half for each of its faces. */
fn push(i: i32, j: i32) -> vec2<f32> {
  let c = i + i32(par.nx) * j;
  let k = floorAt(c);
  let slope = slopeAt(i, j);
  let calm = colThermo[k].w;
  let warmth = clamp(warm[c + i32(par.nxny) * k].x - calm, -20.0, 20.0);
  // Half for each face.
  let force = warmth / calm * par.slopeWind * 0.5;
  return select(vec2<f32>(0.0), slope * force, length(slope) > 1e-4);
}
@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let joined = par.wrap > 0.5;
  // On a joined map the last face is the first one: joinEdges copies it.
  if (j < ny && (i < nx || (i == nx && !joined))) {
    let a = nearCell(i - 1, nx);
    let b = nearCell(i, nx);
    let ka = floorAt(a + nx * j);
    let kb = floorAt(b + nx * j);
    let row = i + (nx + 1) * j;
    let layer = (nx + 1) * ny;
    if ((i > 0 || joined) && ka >= kb) { u[row + layer * ka] = u[row + layer * ka] + push(a, j).x; }
    if (i < nx && kb >= ka) { u[row + layer * kb] = u[row + layer * kb] + push(b, j).x; }
  }
  if (i < nx && (j < ny || (j == ny && !joined))) {
    let a = nearCell(j - 1, ny);
    let b = nearCell(j, ny);
    let ka = floorAt(i + nx * a);
    let kb = floorAt(i + nx * b);
    let row = i + nx * j;
    let layer = nx * (ny + 1);
    if ((j > 0 || joined) && ka >= kb) { v[row + layer * ka] = v[row + layer * ka] + push(i, a).y; }
    if (j < ny && kb >= ka) { v[row + layer * kb] = v[row + layer * kb] + push(i, b).y; }
  }
}
`,jf={block:4,marginM:3e3,depthM:600,cloud:.01,lift:1,heat:.7,topM:0,settleS:60,every:4};function Tf(n){const t=jf,e=(a,o,r,i)=>typeof a=="number"&&Number.isFinite(a)?Math.min(r,Math.max(o,a)):i;return{block:Math.round(e(n.block,2,8,t.block)),marginM:e(n.marginM,0,4e4,t.marginM),depthM:e(n.depthM,0,5e3,t.depthM),cloud:e(n.cloud,1e-4,1,t.cloud),lift:e(n.lift,.1,20,t.lift),heat:e(n.heat,.05,10,t.heat),under:n.under!==!1,topM:e(n.topM,0,3e4,t.topM),settleS:e(n.settleS,5,3600,t.settleS),every:Math.round(e(n.every,1,30,t.every))}}const Un=(n,t)=>Math.ceil(n/t),Wn=(n,t)=>Math.ceil((n-1)/t)+1,Lc=(n,t)=>Math.min(8,Math.max(1,Math.ceil(t.marginM/(t.block*Math.min(n.dx,n.dy))))),Pf=(n,t)=>1-Math.exp(-t/n.settleS);class Ff{constructor(t,e){P(this,"plan");P(this,"bx");P(this,"by");P(this,"on");P(this,"seen");P(this,"age",0);this.grid=t,this.plan=e,this.bx=Un(t.nx,e.block),this.by=Un(t.ny,e.block),this.on=new Uint8Array(this.bx*this.by*t.nz),this.seen=new Uint8Array(this.on.length)}follow(t,e){this.age++%this.plan.every===0&&this.look(t,e)}look(t,e){const{nx:a,ny:o,nz:r,lv:i}=this.grid,{bx:s,by:l,plan:c,seen:h,on:u}=this,d=a*o,p=s*l,f=c.cloud*.001,y=new Uint8Array(r);for(let g=0;g<l;g++)for(let v=0;v<s;v++){const b=Math.min(a,(v+1)*c.block),k=Math.min(o,(g+1)*c.block);let M=!1;for(let A=r-1;A>=0;A--){let C=0,S=0,T=1/0,j=-1/0,E=!1;for(let F=g*c.block;F<k;F++)for(let _=v*c.block;_<b;_++){const B=_+a*F,R=B+A*d;C=Math.max(C,t.qc[R]+t.qr[R]+t.qi[R]+t.qs[R]+t.qg[R]+t.qh[R]),S=Math.max(S,Math.abs(t.w[R]),Math.abs(t.w[R+d])),T=Math.min(T,t.theta[R]),j=Math.max(j,t.theta[R]),e&&e[B]>0&&A<e[B]+2&&(E=!0)}M||(M=C>f),y[A]=C>f||S>c.lift||j-T>c.heat||E||c.under&&M?1:0}const q=v+s*g;let z=-1/0;for(let A=0;A<r;A++)y[A]&&(z=i.zc[A]),h[q+A*p]=i.zc[A]-z<=c.depthM?1:0;z=1/0;for(let A=r-1;A>=0;A--)y[A]&&(z=i.zc[A]),z-i.zc[A]<=c.depthM&&(h[q+A*p]=1)}const x=Lc(this.grid,c),w=this.grid.wrap,m=(g,v)=>w?(g+8*v)%v:Math.min(v-1,Math.max(0,g));for(let g=0;g<r;g++){const v=c.topM>0&&i.zc[g]>c.topM;for(let b=0;b<l;b++)for(let k=0;k<s;k++){let M=0;for(let q=-x;q<=x&&!M&&!v;q++)for(let z=-x;z<=x&&!M;z++)M=h[m(k+z,s)+s*m(b+q,l)+g*p];u[k+s*b+g*p]=M}}}share(){let t=0;for(const e of this.on)t+=e;return t/this.on.length}}function Ef(n,t){const e=n.clearAir;return e?[e.block,Pf(e,t),e.topM>0?e.topM:1e9,e.cloud*.001,e.lift,e.heat,e.under?1:0,Lc(n,e),e.depthM]:[0,0,0,0,0,0,0,0,0]}const _f=n=>`
${n}
@group(1) @binding(0) var<storage, read> warm: array<vec4<f32>>;
@group(1) @binding(1) var<storage, read> cold: array<vec4<f32>>;
@group(1) @binding(2) var<storage, read> w: array<f32>;
@group(1) @binding(3) var<storage, read_write> seen: array<f32>;
${jt(4)}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let b = i32(par.block);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  let p = i32(id.x);
  let q = i32(id.y);
  let bx = (nx + b - 1) / b;
  let by = (ny + b - 1) / b;
  if (p >= bx || q >= by) { return; }
  let col = p + bx * q;
  let layer = bx * by;
  var cloudAbove = false;
  var last = 1e9;
  for (var k = nz - 1; k >= 0; k = k - 1) {
    var water = 0.0;
    var draft = 0.0;
    var low = 1e9;
    var high = -1e9;
    var ground = false;
    for (var j = q * b; j < min(ny, (q + 1) * b); j = j + 1) {
      for (var i = p * b; i < min(nx, (p + 1) * b); i = i + 1) {
        let c = i + nx * (j + ny * k);
        let a = warm[c];
        water = max(water, a.z + a.w + dot(cold[c], vec4<f32>(1.0)));
        draft = max(draft, max(abs(w[c]), abs(w[c + nx * ny])));
        low = min(low, a.x);
        high = max(high, a.x);
        let open = floorAt(i + nx * j);
        ground = ground || (open > 0 && k < open + 2);
      }
    }
    cloudAbove = cloudAbove || water > par.seeCloud;
    let flag = water > par.seeCloud || draft > par.seeLift || high - low > par.seeHeat || ground || (par.underCloud > 0.5 && cloudAbove);
    let z = par.lev[k].w;
    last = select(last, z, flag);
    // 2 where it was found, 1 below it.
    seen[col + k * layer] = select(select(0.0, 1.0, last - z <= par.depth), 2.0, flag);
  }
  last = -1e9;
  for (var k = 0; k < nz; k = k + 1) {
    let z = par.lev[k].w;
    let was = seen[col + k * layer];
    last = select(last, z, was > 1.5);
    seen[col + k * layer] = select(min(was, 1.0), 1.0, z - last <= par.depth);
  }
}
`,Rf=n=>`
${n}
@group(1) @binding(0) var<storage, read> seen: array<f32>;
@group(1) @binding(1) var<storage, read_write> mask: array<f32>;

@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let b = i32(par.block);
  let bx = (i32(par.nx) + b - 1) / b;
  let by = (i32(par.ny) + b - 1) / b;
  let p = i32(id.x);
  let q = i32(id.y);
  let k = i32(id.z);
  if (p >= bx || q >= by || k >= i32(par.nz)) { return; }
  let m = i32(par.margin);
  var any_ = 0.0;
  for (var dq = -m; dq <= m; dq = dq + 1) {
    for (var dp = -m; dp <= m; dp = dp + 1) {
      any_ = max(any_, seen[nearCell(p + dp, bx) + bx * (nearCell(q + dq, by) + by * k)]);
    }
  }
  mask[p + bx * (q + by * k)] = select(any_, 0.0, par.lev[k].w > par.coarseFrom);
}
`,sr=`
fn detailAt(i: i32, j: i32, k: i32) -> f32 {
  let b = max(1, i32(par.block));
  let bx = (i32(par.nx) + b - 1) / b;
  let by = (i32(par.ny) + b - 1) / b;
  return mask[i / b + bx * (j / b + by * k)];
}
`,lr=`
${sr}
fn anchors(n: i32) -> i32 {
  let b = max(1, i32(par.block));
  return (n - 1 + b - 1) / b + 1;
}
/** Some block that leans on point p, q is clear. */
fn anchorUsed(p: i32, q: i32, k: i32) -> bool {
  let b = max(1, i32(par.block));
  let i0 = clamp((p - 1) * b, 0, i32(par.nx) - 1);
  let i1 = clamp(p * b, 0, i32(par.nx) - 1);
  let j0 = clamp((q - 1) * b, 0, i32(par.ny) - 1);
  let j1 = clamp(q * b, 0, i32(par.ny) - 1);
  return min(min(detailAt(i0, j0, k), detailAt(i1, j0, k)), min(detailAt(i0, j1, k), detailAt(i1, j1, k))) < 0.5;
}
`,cr=n=>`
${sr}
fn betweenAnchors(n: vec3<i32>, i: i32, j: i32, k: i32) -> f32 {
  let b = max(1, i32(par.block));
  let p = i / b;
  let q = j / b;
  let ax = (n.x - 1 + b - 1) / b + 1;
  let ay = (n.y - 1 + b - 1) / b + 1;
  let i0 = p * b;
  let j0 = q * b;
  let i1 = min(i0 + b, n.x - 1);
  let j1 = min(j0 + b, n.y - 1);
  let f = vec2<f32>(f32(i - i0) / f32(max(1, i1 - i0)), f32(j - j0) / f32(max(1, j1 - j0)));
  let p1 = min(p + 1, ax - 1);
  let q1 = min(q + 1, ay - 1);
  let plane = n.x * n.y * k;
  let level = ax * ay * k;
  let keep = 1.0 - par.settle;
  let c00 = coarse[p + ax * q + level] - keep * ${n}[i0 + n.x * j0 + plane];
  let c10 = coarse[p1 + ax * q + level] - keep * ${n}[i1 + n.x * j0 + plane];
  let c01 = coarse[p + ax * q1 + level] - keep * ${n}[i0 + n.x * j1 + plane];
  let c11 = coarse[p1 + ax * q1 + level] - keep * ${n}[i1 + n.x * j1 + plane];
  return keep * ${n}[i + n.x * j + plane] + mix(mix(c00, c10, f.x), mix(c01, c11, f.x), f.y);
}
`;class Ic{constructor(t,e,a){P(this,"nz");P(this,"zTop");P(this,"dz");P(this,"even");P(this,"zc");P(this,"zf");P(this,"h");P(this,"hw");P(this,"hMin");P(this,"plan");P(this,"key");this.nz=t,this.zTop=e,this.dz=e/t;const o=a?Lf(t,e,a):null;if(this.even=!o,this.plan=o?{...a}:null,this.zc=new Float64Array(t),this.zf=new Float64Array(t+1),this.h=new Float64Array(t),this.hw=new Float64Array(t+1),o){for(let i=0;i<t;i++)this.h[i]=o[i],this.zf[i+1]=this.zf[i]+o[i];this.zf[t]=e;for(let i=0;i<t;i++)this.zc[i]=.5*(this.zf[i]+this.zf[i+1]);this.hw[0]=this.h[0],this.hw[t]=this.h[t-1];for(let i=1;i<t;i++)this.hw[i]=this.zc[i]-this.zc[i-1]}else{for(let i=0;i<t;i++)this.zc[i]=(i+.5)*this.dz,this.zf[i]=i*this.dz;this.zf[t]=t*this.dz,this.h.fill(this.dz),this.hw.fill(this.dz)}let r=1/0;for(const i of this.h)r=Math.min(r,i);this.hMin=r,this.key=this.even?`${t}/${this.dz}`:`${t}/${e}/${a.surfaceM}/${a.fineM}/${a.shape}/${a.maxM}`}levelOf(t){return this.even?t/this.dz-.5:za(this.zc,t)}faceOf(t){return this.even?t/this.dz:za(this.zf,t)}span(t,e){return this.even?e/this.dz:za(this.zf,this.zf[t]+e)-t}climb(t,e){return this.even?e/this.dz:za(this.zc,this.zc[t]+e)-t}rung(t){return this.even?Math.floor(this.nz*t):Math.floor(za(this.zf,t*this.zTop))}underLid(t){const e=this.rung(.75);return t<e?-1:this.even?(t-e)/Math.max(1,this.nz-1-e):(this.zc[t]-this.zc[e])/Math.max(1,this.zc[this.nz-1]-this.zc[e])}heightAt(t){if(this.even)return(t+.5)*this.dz;const{zc:e,nz:a}=this;if(t<=0)return e[0]+t*(e[1]-e[0]);if(t>=a-1)return e[a-1]+(t-a+1)*(e[a-1]-e[a-2]);const o=Math.floor(t);return e[o]+(t-o)*(e[o+1]-e[o])}faceHeight(t){if(this.even)return t*this.dz;const{zf:e,nz:a}=this;if(t<=0)return t*this.h[0];if(t>=a)return e[a]+(t-a)*this.h[a-1];const o=Math.floor(t);return e[o]+(t-o)*this.h[o]}}function za(n,t){const e=n.length;let a=0,o=e-1;for(;o-a>1;){const r=a+o>>1;n[r]<=t?a=r:o=r}return a+(t-n[a])/(n[a+1]-n[a])}function Dc(n){const t=Math.round((n==null?void 0:n.rounds)??8);return Math.min(24,Math.max(3,Number.isFinite(t)?t:8))}const Bf=.6;function Lf(n,t,e){const a=t/n,o=Math.max(.5,Math.min(4,e.shape)),r=Math.max(0,e.fineM),i=Math.max(5,e.surfaceM,r/(Bf*n));if(!(i<.95*a))return null;const s=Math.max(1,Math.min(n-2,Math.round(r/i))),l=Math.max(e.maxM,i),c=(y,x)=>{const w=new Float64Array(n);let m=0;for(let g=0;g<n;g++){const v=g<s?0:(g-s+1)/(n-s);w[g]=Math.min(x,i*(1+y*v**o)),m+=w[g]}return{out:w,sum:m}},h=i*s+l*(n-s)>t*1.02?l:1/0;let u=0,d=1;for(;c(d,h).sum<t&&d<1e7;)d*=2;for(let y=0;y<60;y++){const x=.5*(u+d);c(x,h).sum<t?u=x:d=x}const{out:p,sum:f}=c(d,h);for(let y=0;y<n;y++)p[y]*=t/f;return p}function hr(n,t,e,a,o){const{nz:r,h:i,hw:s}=n,l=h=>Float64Array.from({length:r},(u,d)=>h(d)),c={ax:l(h=>t[h]/(a*a)),ay:l(h=>t[h]/(o*o)),above:l(h=>h<r-1?e[h+1]/(i[h]*s[h+1]):0),below:l(h=>h>0?e[h]/(i[h]*s[h]):0),inv:new Float64Array(r),up:new Float64Array(r)};for(let h=0;h<r;h++){const u=2*c.ax[h]+2*c.ay[h]+c.above[h]+c.below[h];c.inv[h]=1/(u-(h>0?c.below[h]*c.up[h-1]:0)),c.up[h]=c.above[h]*c.inv[h]}return c}const If=64,Df=.55;function Oc(n,t){const e=Math.pow(If/Math.max(8,n),Df);return Math.max(250,Math.min(2e3,t*e))}class ur{constructor(t){P(this,"nx");P(this,"ny");P(this,"nz");P(this,"zTop");P(this,"xExtent");P(this,"yExtent");P(this,"xyExtent");P(this,"dx");P(this,"dy");P(this,"dz");P(this,"lv");P(this,"n");P(this,"nu");P(this,"nv");P(this,"nw");P(this,"wrap");P(this,"clearAir");if(this.nx=Math.max(8,Math.floor(t.nx)),this.ny=Math.max(8,Math.floor(t.ny)),this.nz=Math.max(8,Math.floor(t.nz)),this.zTop=Math.max(2e3,t.zTop),this.wrap=t.wrap===!0,this.clearAir=t.clearAir?Tf(t.clearAir):null,t.xExtent!=null&&t.yExtent!=null&&Number.isFinite(t.xExtent)&&Number.isFinite(t.yExtent))this.xExtent=Math.max(1e3,t.xExtent),this.yExtent=Math.max(1e3,t.yExtent),this.dx=this.xExtent/this.nx,this.dy=this.yExtent/this.ny;else{const e=Math.max(200,t.dxMeters??1e3);this.dx=Oc(this.nx,e),this.dy=Oc(this.ny,e),this.xExtent=this.nx*this.dx,this.yExtent=this.ny*this.dy}this.xyExtent=Math.max(this.xExtent,this.yExtent),this.lv=new Ic(this.nz,this.zTop,t.layers),this.dz=this.lv.dz,this.n=this.nx*this.ny*this.nz,this.nu=(this.nx+1)*this.ny*this.nz,this.nv=this.nx*(this.ny+1)*this.nz,this.nw=this.nx*this.ny*(this.nz+1)}nearI(t){return Ot(t,this.nx,this.wrap)}nearJ(t){return Ot(t,this.ny,this.wrap)}idx(t,e,a){return t+this.nx*(e+this.ny*a)}uIdx(t,e,a){return t+(this.nx+1)*(e+this.ny*a)}vIdx(t,e,a){return t+this.nx*(e+(this.ny+1)*a)}wIdx(t,e,a){return t+this.nx*(e+this.ny*a)}cellCount(){return this.n}estimateBytes(){return(this.n*10+this.nu+this.nv+this.nw+this.nx*this.ny*7+this.nz*7)*4}uCenter(t,e,a,o){return .5*(t[this.uIdx(e,a,o)]+t[this.uIdx(e+1,a,o)])}vCenter(t,e,a,o){return .5*(t[this.vIdx(e,a,o)]+t[this.vIdx(e,a+1,o)])}wCenter(t,e,a,o){return .5*(t[this.wIdx(e,a,o)]+t[this.wIdx(e,a,o+1)])}}function Ot(n,t,e){return n>=0&&n<t?n:e?(n%t+t)%t:n<0?0:t-1}function kn(n,t,e){if(n.wrap)for(let a=0;a<n.nz;a++){for(let o=0;o<n.ny;o++)t[n.uIdx(n.nx,o,a)]=t[n.uIdx(0,o,a)];for(let o=0;o<n.nx;o++)e[n.vIdx(o,n.ny,a)]=e[n.vIdx(o,0,a)]}}let Nc=160,Gc=160,dr=72;function fr(n){Nc=Math.max(64,Math.min(320,Math.floor(n.nx))),Gc=Math.max(64,Math.min(320,Math.floor(n.ny))),dr=Math.max(32,Math.min(128,Math.floor(n.nz)))}function ce(n,t,e,a){const o=Math.max(1,Math.ceil(n/Nc)),r=Math.max(1,Math.ceil(t/Gc));if(a&&!a.even){const s=Math.min(128,Math.round(dr*1.75)),l=Math.min(s,Math.max(e,Math.ceil(a.zTop/a.hMin)));return{sx:o,sy:r,sz:1,nx:Math.ceil(n/o),ny:Math.ceil(t/r),nz:l}}const i=Math.max(1,Math.ceil(e/dr));return{sx:o,sy:r,sz:i,nx:Math.ceil(n/o),ny:Math.ceil(t/r),nz:Math.ceil(e/i)}}function mr(n,t,e){const a=n.zTop/t,o=Math.max(0,Math.min(n.nz-1,n.levelOf((e+.5)*a))),r=Math.min(n.nz-2,Math.floor(o)),i=s=>Math.max(0,Math.min(n.nz,Math.ceil(n.levelOf(s)-1e-9)));return{lo:r,up:o-r,from:i(e*a),to:e===t-1?n.nz:i((e+1)*a)}}function Uc(n,t,e,a,o){const r=t.nx*t.ny*4,i=new Uint8Array(r*n.nz);o(i);for(let l=0,c=0;l<n.nz;l++)for(let h=0;h<t.ny;h++)for(let u=0;u<t.nx;u++,c+=4)a(c,u,h,l);const s=t.nx*4;for(let l=0;l<t.nz;l++){const c=mr(n,t.nz,l);for(let h=0;h<t.ny;h++){const u=s*(l+t.nz*(t.ny-1-h)),d=s*h,p=c.lo*r+d,f=p+r;for(let y=0;y<s;y++){let x=i[p+y]+(i[f+y]-i[p+y])*c.up;for(let w=c.from;w<c.to;w++)i[w*r+d+y]>x&&(x=i[w*r+d+y]);e[u+y]=x}}}}function Of(n,t,e,a,o,r,i=!1,s=null,l=null){return new ur({nx:n,ny:t,nz:e,zTop:a,xExtent:o,yExtent:r,wrap:i,layers:s,clearAir:l})}const Eo=0,_o=1,Wc=2,$c=3,Nf=4,Gf=5,Ro=6,Uf=7,Vc=8,Wf=[236,266],$f=[271,275],Vf=300,Hf=3600;let qn=!1,be=[],Aa=null,Se=null,pr=0,Me=null,Kt=0,$n=0,Sa=0,Vn=-1/0;const yr=()=>Sa;function Hc(){qn=!1,be=[],Aa=Se=Me=null,Vn=-1/0,Sa++}function xr(n,t){const{n:e,nz:a,data:o}=n;if(o.length!==Vc*a*e*e)throw new Error("The air of the synoptic model has another shape.");if(Me&&!t&&Kt===e&&$n===a?(Se=Me.slice(),pr=n.time):Se=null,Aa=o.slice(),t){const r=(e*e-1)/2;for(let i=0;i<Vc*a;i++)Aa.fill(o[i*e*e+r],i*e*e,(i+1)*e*e)}Aa.fill(0,Ro*a*e*e),Se==null||Se.fill(0,Ro*a*e*e),be=[n],Kt=e,$n=a,qn=!0,Me=new Float32Array(o.length),Vn=-1/0,Jc(n.time)}function Xf(n){if(!qn||n.n!==Kt||n.nz!==$n)return;const t=be[be.length-1];n.time>t.time&&be.push(n)}function Jf(n){qn&&(qn=!1,Se=Me.slice(),pr=n,be=[],Vn=-1/0)}function Xc(n){!Me||n-Vn<Vf-.001||Jc(n)}function Jc(n){Vn=n;const t=Me,e=Se?1-Math.min(1,Math.max(0,(n-pr)/Hf)):0;if(e>0)for(let a=0;a<t.length;a++)t[a]=Se[a]*e;else t.fill(0),Se=null;if(qn){for(;be.length>2&&be[1].time<=n;)be.shift();const a=be[0],o=be[1]??a,r=o===a?0:Math.min(1,Math.max(0,(n-a.time)/(o.time-a.time)));for(let i=0;i<t.length;i++)t[i]+=a.data[i]*(1-r)+o.data[i]*r-Aa[i]}Sa++,!qn&&e===0&&(Vn=1/0)}function ie(n,t,e,a){const o=Me,r=Kt,i=Math.min(1,Math.max(0,t))*(r-1),s=Math.min(1,Math.max(0,e))*(r-1),l=Math.min(r-2,Math.floor(i)),c=Math.min(r-2,Math.floor(s)),h=i-l,u=s-c,d=(n*$n+a)*r*r+c*r+l;return(o[d]*(1-h)+o[d+1]*h)*(1-u)+(o[d+r]*(1-h)+o[d+r+1]*h)*u}function Bo(n){return Me!==null&&$n===n}function Yf(n,t,e){return{cloud:Math.max(0,ie(Ro,n,t,e)),fall:Math.max(0,ie(Uf,n,t,e)),theta:ie(Eo,n,t,e),qv:ie(_o,n,t,e),u:ie(Wc,n,t,e),v:ie($c,n,t,e)}}const Yc=([n,t],e)=>Math.min(1,Math.max(0,(t-e)/(t-n))),Kc=n=>Yc(Wf,n),Kf=n=>Yc($f,n);function Qc(n){return Math.min(1,Math.max(0,(n-.72)/.14))}function wr(n,t){const e=Kt,a=(n*$n+t)*e*e;let o=0,r=0;for(let i=0;i<e;i++)for(let s=0;s<e;s++){const l=(s===0||s===e-1?.5:1)*(i===0||i===e-1?.5:1);o+=l*Me[a+s+i*e],r+=l}return o/r}function Qf(n,t,e){if(!Bo(n.nz))return;const{nx:a,ny:o,nz:r}=n;for(let i=0;i<r;i++){const s=wr(Eo,i),l=wr(_o,i);for(let c=0;c<o;c++){const h=c/Math.max(1,o-1);for(let u=0;u<a;u++){const d=u/Math.max(1,a-1),p=n.idx(u,c,i);t[p]+=ie(Eo,d,h,i)-s,e[p]=Math.max(0,e[p]+ie(_o,d,h,i)-l)}}}}class Zc{constructor(){P(this,"seen",0);P(this,"inBase",null);P(this,"inWind",null)}restart(){this.seen=-1,this.inBase=this.inWind=null}begin(t,e){if(this.restart(),!Bo(t.nz))return;const{nx:a,ny:o,nz:r}=t;for(let i=0;i<r;i++)for(let s=0;s<=o;s++){const l=Math.min(1,s/Math.max(1,o-1));for(let c=0;c<=a;c++){const h=Math.min(1,c/Math.max(1,a-1));if(c<a&&s<o){const u=t.idx(c,s,i);e.theta[u]+=ie(Eo,h,l,i),e.qv[u]=Math.max(0,e.qv[u]+ie(_o,h,l,i));const d=ie(Ro,h,l,i);if(d>1e-7){const p=e.theta[u]*Xt(e.p0[i]),f=Pt(p,e.p0[i]),y=Qc(e.qv[u]/f)*Math.min(1,d/5e-5),x=Kc(p);e.qv[u]+=y*Math.max(0,f-e.qv[u]),e.qc[u]+=y*d*(1-x),e.qi[u]+=y*d*x}}s<o&&(e.u[t.uIdx(c,s,i)]+=ie(Wc,c/a,l,i)),c<a&&(e.v[t.vIdx(c,s,i)]+=ie($c,h,s/o,i))}}this.follow(t,e)}follow(t,e){const{nx:a,ny:o,nz:r}=t;if(this.seen===Sa)return!1;this.seen=Sa;const i=Kt*Kt*r;if(!Bo(r)||t.wrap)return!1;ya(e);const s=this.inBase??new Float32Array(4*r),l=new Float32Array(4*r);for(let f=0;f<r;f++){for(let w=0;w<4;w++)l[4*f+w]=wr(w,f);const y=l[4*f]-s[4*f],x=l[4*f+1]-s[4*f+1];e.theta0[f]+=y,e.qv0[f]=Math.max(1e-7,e.qv0[f]+x),e.u0[f]+=l[4*f+2]-s[4*f+2],e.v0[f]+=l[4*f+3]-s[4*f+3]}this.inBase=l;const c=Me.slice(Nf*i,(Gf+1)*i),h=this.inWind??new Float32Array(c.length),u=c.map((f,y)=>f-h[y]),d=(f,y,x)=>{const w=Math.min(Kt-2,Math.floor(y)),m=Math.min(Kt-2,Math.floor(x)),g=f+m*Kt+w,v=y-w,b=x-m;return(u[g]*(1-v)+u[g+1]*v)*(1-b)+(u[g+Kt]*(1-v)+u[g+Kt+1]*v)*b},p=(f,y)=>Math.min(1,f/Math.max(1,y))*(Kt-1);for(let f=0;f<r;f++){const y=f*Kt*Kt;for(let x=0;x<o;x++)for(let w=0;w<=a;w++)e.uBal[t.uIdx(w,x,f)]+=d(y,p(w,a),p(x,o-1));for(let x=0;x<=o;x++)for(let w=0;w<a;w++)e.vBal[t.vIdx(w,x,f)]+=d(i+y,p(w,a-1),p(x,o))}return this.inWind=c,!0}}class t0{constructor(){P(this,"theta",new Float32Array(0));P(this,"qv",new Float32Array(0));P(this,"lift",new Float32Array(0));P(this,"version",0);P(this,"du",new Float32Array(0));P(this,"dv",new Float32Array(0));P(this,"stamp",[]);P(this,"windIn",null);P(this,"windVersion",-1);P(this,"spareU",new Float32Array(0));P(this,"spareV",new Float32Array(0));P(this,"nest",!1)}refresh(t,e,a=e0(),o=!1){this.nest=o,this.fill(t,e,a?Gt():null),a&&this.moveWind(t,e)}prepare(t,e,a){if(!e0())return;const o=X1(a);o&&this.fill(t,e,o)}moveWind(t,e){if(this.windIn===e&&this.windVersion===this.version)return;this.windIn=e,this.windVersion=this.version;const{uBal:a,vBal:o,patternU:r,patternV:i}=e;if(!(!a||!o||(r==null?void 0:r.length)!==t.nu||(i==null?void 0:i.length)!==t.nv)){this.spareU.length!==t.nu&&(this.spareU=new Float32Array(t.nu)),this.spareV.length!==t.nv&&(this.spareV=new Float32Array(t.nv)),Yi(t,this.du,this.dv,this.spareU,this.spareV);for(let s=0;s<t.nu;s++)a[s]+=this.spareU[s]-r[s];for(let s=0;s<t.nv;s++)o[s]+=this.spareV[s]-i[s];r.set(this.spareU),i.set(this.spareV)}}fill(t,e,a){const o=Zf(t,e,a);if(this.nest||o.push(yr()),tm(o,this.stamp))return;const r=t.nx*t.ny;if(this.theta.length!==t.n&&(this.theta=new Float32Array(t.n),this.qv=new Float32Array(t.n)),a&&this.du.length!==t.n&&(this.du=new Float32Array(t.n),this.dv=new Float32Array(t.n)),this.lift.length!==r&&(this.lift=new Float32Array(r)),a)Q1(t,e.theta0,e.qv0,e.p0,this,a);else{for(let i=0;i<t.nz;i++)this.theta.fill(e.theta0[i],i*r,(i+1)*r),this.qv.fill(e.qv0[i],i*r,(i+1)*r);this.lift.fill(0)}this.nest||Qf(t,this.theta,this.qv),this.stamp=o,this.version++}}function e0(){const n=zt();return n.enableSynoptic||n.enableFronts}function Zf(n,t,e){const a=[n.nx,n.ny,n.nz,n.dz,n.lv.h[0]];for(let o=0;o<n.nz;o++)a.push(t.theta0[o],t.qv0[o],t.p0[o]);if(!e)return a;if(e.enabled===!1)return a.push(0),a;a.push(1,ct().frontForce,e.move?e.moveSpeed??35:0,e.jetstream?e.jetstreamSouth??.5:-1),a.push(e.latitudeDeg,e.marine?1:0,Kd(),...J1());for(const o of e.fronts)if(!(!o.enabled||o.points.length<2)){a.push(-1,b1.indexOf(o.kind),o.points.length,o.strength??1,o.weight??1,o.force??1);for(const r of o.points)a.push(r.x,r.y)}for(const o of e.centers)o.enabled&&a.push(-2,o.kind==="low"?1:0,o.x,o.y,o.hPa);return a}function tm(n,t){if(n.length!==t.length)return!1;for(let e=0;e<n.length;e++)if(!Object.is(n[e],t[e]))return!1;return!0}function Ca(n,t,e,a,o,r,i,s,l){const{nx:c,ny:h,nz:u,dz:d}=n,p=c*h,{rho0:f}=t;let y=!0;for(let x=0,w=p*u;x<w;x++)if(e[x]!==0){y=!1;break}if(!y){if(!n.lv.even){em(n,t,e,o,r,i,s,l);return}a.fill(0);for(let x=0;x<u;x++){const w=f[x];for(let m=0;m<p;m++){const g=e[m+x*p];if(g<=0)continue;const v=l?l[m]:0;if(x<v)continue;const b=Math.min(48,i(g,w)*o/Math.max(d,1));if(b<=0){a[m+x*p]+=g;continue}const k=x-b,M=Math.floor(k),q=k-M;let z=0;if(M>=v?a[m+M*p]+=g*(1-q)*w/f[M]:z+=1-q,M>=v-1?q>0&&(a[m+(M+1)*p]+=g*q*w/f[M+1]):z+=q,z>0&&r){const A=g*z*w*d;r[m]+=A,o>0&&(t.precipRate[m]+=A/o*3600),s==null||s(m,g,w,A,z)}}}e.set(a)}}function em(n,t,e,a,o,r,i,s){const{nx:l,ny:c,nz:h,lv:u}=n,d=l*c,{rho0:p}=t;for(let f=0;f<d;f++){const y=s?s[f]:0;let x=0,w=0;for(let m=h-1;m>=y;m--){const g=f+m*d,v=e[g];if(v<=0&&x<=0)continue;const b=p[m],k=r(Math.max(v,w/b),b),M=v*b*u.h[m]+x,q=M/(1+k*a/u.h[m]);e[g]=q/(b*u.h[m]),x=M-q,w=q/u.h[m]}if(x>0&&o){o[f]+=x,a>0&&(t.precipRate[f]+=x/a*3600);const m=e[f+y*d];i==null||i(f,m,p[y],x,x/Math.max(1e-12,m*p[y]*u.h[y]))}}}const At=334e3,Et=Dt+At,he=273.15,Lo=235.15,zn=4187,n0=-5,a0=25e4,Ze=1e-12,Io=94e-11,o0=900,nm=Math.PI/6*1e3*2e-5**3,am=35e7;function om(n){return n>=-3||n<=-8?0:n>-5?(-3-n)/2:(n+8)/3}const Ce=.0243,An=226e-7,Do=151e-7,Oo=.6,Sn=3e6,ja=100,Hn=152.93*.01**.75,No=.25,i0=2.5493,r0=8.285,s0=1.8712,l0=.001,c0=.001,Xn=4e4,tn=400,gr=.6,Ta=8e6,Pa=1e3,h0=100,Go=11.6317,u0=3.3234,d0=1.6084,f0=6e-4,m0=.001,Fa=4e4,ue=900,p0=2106,y0=60,x0=.0015;function Ea(n,t){if(n>=0)return Uo(n,t);const e=611.21*Math.exp(22.587*n/(n+273.86));return Math.min(.045,Math.max(0,.622*e/Math.max(1e3,t-e)))}function Uo(n,t){return Ae(ze(n+he),t)}function im(n){return n>=n0||!zt().enableIceNucleation?0:Math.min(a0,5*Math.exp(.304*-n))*ct().iceNucleation}function rm(n,t,e){return Math.cbrt(6*e*n/(Math.PI*o0*t))}const vr=[7939e-11,7841e-10,3369e-9,4336e-9,5285e-9,3728e-9,1852e-9,2991e-10,4248e-10,7434e-10,1812e-9,4394e-9,9145e-9,1725e-8,3348e-8,1725e-8,9175e-9,4412e-9,2252e-9,9115e-10,4876e-10,3473e-10,4758e-10,6306e-10,8573e-10,7868e-10,7192e-10,6513e-10,5956e-10,5333e-10,4834e-10],br=[.4006,.4831,.532,.5307,.5319,.5249,.4888,.3894,.4047,.4318,.4771,.5183,.5463,.5651,.5813,.5655,.5478,.5203,.4906,.4447,.4126,.396,.4149,.432,.4506,.4483,.446,.4433,.4413,.4382,.4361];function sm(n,t){const e=Math.min(31,Math.max(1,-n))-1,a=Math.min(29,Math.floor(e)),o=e-a,r=t*1e3;return .001*((1-o)*vr[a]*r**br[a]+o*vr[a+1]*r**br[a+1])}function w0(n,t){return(Math.PI*ja*Sn/(t*n))**.25}function g0(n,t,e){return n>1e-9?Hn*r0/6*w0(n,t)**-No*Math.sqrt(e/t):0}function lm(n,t){return(Math.PI*tn*Xn/(t*n))**.25}function Mr(n,t){return Math.sqrt(4*9.81*t/(3*gr*n))}function kr(n,t){return n>1e-9?Mr(t,tn)*Go/6*lm(n,t)**-.5:0}const cm=(n,t)=>(Math.PI*ue*Fa/(t*n))**.25;function Wo(n,t){if(!(n>1e-9))return 0;const e=Math.max(t,.25);return Mr(e,ue)*Go/6*cm(n,e)**-.5}function hm(n,t,e,a,o){const r=t[a];r<=0||n[a]*o>=Lo||(t[a]=0,e[a]+=r,n[a]+=At/(ot*o)*r)}function v0(n,t,e){const a=n[e];t[e]=a>1e-12?Math.min(a/Ze,Math.max(a/Io,t[e])):0}function um(n,t,e,a,o,r,i,s,l,c){const h=n[r]*i,u=h-he;if(u>=0||h<Lo)return;const d=Ea(u,s),p=(t[r]-d)/(1+Et*Et*d/(ot*te*h*h)),f=Et/(ot*i),y=im(u)/l-o[r];let x=0;p>0&&y>0&&(x=Math.min(p,y*Ze)*Math.min(1,c/20),o[r]+=x/Ze);const w=e[r]+x,m=o[r];if(w>1e-12&&m>0)if(t[r]>d){const v=Math.max(1e-8,Uo(u,s)-d),b=m*sm(u,w/m)*((t[r]-d)/v)*c;x+=Math.max(0,Math.min(b,p-x))}else{const v=Et*Et/(Ce*te*h*h),b=1/(l*d*An),k=Math.min(w,m*2*Math.PI*rm(w,m*l,l)*(1-t[r]/d)/(v+b)*c);x-=k,o[r]*=1-k/w}e[r]=Math.max(0,e[r]+x),t[r]=Math.max(0,t[r]-x),n[r]+=f*x;const g=e[r]-o[r]*Io;g>0&&(e[r]-=g,a[r]+=g)}function dm(n,t,e,a,o,r,i,s,l,c,h,u){const d=n[i]*s,p=d-he;if(p<0&&a[i]>0){const g=ct(),v=c0*g.iceAutoconvRate*Math.exp(.025*p)*Math.max(0,a[i]-l0*g.iceAutoconvThresh),b=Math.min(a[i],v*u);a[i]-=b,o[i]+=b}if(o[i]<=1e-9)return 0;const f=w0(o[i],c),y=Math.sqrt(h/c),x=Math.PI*Sn*Hn*i0/(4*f**(3+No))*y,w=Sn*(.78/(f*f)+.31*Oo**(1/3)*s0*Math.sqrt(Hn)*y**.5/Math.sqrt(Do)*f**(-5.25/2));let m=0;if(p<0){const g=Math.min(a[i],x*Math.exp(.025*p)*a[i]*u);a[i]-=g,o[i]+=g;const v=Math.min(e[i],x*e[i]*u*(zt().enableRiming?ct().rimingRate:0));e[i]-=v,o[i]+=v,n[i]+=At/(ot*s)*v;const b=Ea(p,l),k=Et*Et/(Ce*te*d*d),M=1/(c*b*An),q=2*Math.PI*(t[i]/b-1)*w/(c*(k+M)),z=q>0?Math.min(q*u,(t[i]-b)/(1+Et*Et*b/(ot*te*d*d))):-Math.min(o[i],-q*u);o[i]=Math.max(0,o[i]+z),t[i]=Math.max(0,t[i]-z),n[i]+=Et/(ot*s)*z,z<0&&(m-=Et/(ot*s)*z)}else{const g=Math.min(e[i],x*e[i]*u);e[i]-=g,r[i]+=g;const v=2*Math.PI*Ce*p*w/(c*At)+zn*p/At*x*e[i],b=Math.min(o[i],v*u,ot*p/At);o[i]-=b,r[i]+=b,n[i]-=At/(ot*s)*b,m+=At/(ot*s)*b}return m}function fm(n,t,e,a,o,r,i,s,l,c,h,u){const d=n[s]*l,p=d-he,f=1/(ot*l);let y=0;if(p<0){if(r[s]>1e-9){const b=(Math.PI*Pa*Ta/(h*r[s]))**.25,k=20*Math.PI*Math.PI*h0*Ta*Pa/h*((Math.exp(-.66*p)-1)/b**7),M=Math.min(r[s],Math.max(0,k)*u);r[s]-=M,i[s]+=M,n[s]+=At*f*M}const g=ct(),v=Math.min(o[s],m0*g.snowToGraupelRate*Math.exp(.09*p)*Math.max(0,o[s]-f0*g.snowToGraupelThresh)*u);o[s]-=v,i[s]+=v}const x=i[s];if(x<=1e-9)return 0;qr(x,h,Xn,tn);const{sweep:w,vent:m}=_a;if(p<0){const g=Math.min(e[s],w*e[s]*u),v=Math.min(r[s],w*r[s]*u),b=Math.min(a[s],w*.1*a[s]*u),k=Math.min(o[s],w*Math.exp(.09*p)*o[s]*u);e[s]-=g,r[s]-=v,a[s]-=b,o[s]-=k,i[s]+=g+v+b+k,n[s]+=At*f*(g+v);const M=Ea(p,c);if(t[s]<M){const q=Et*Et/(Ce*te*d*d),z=1/(h*M*An),A=Math.min(i[s],2*Math.PI*(1-t[s]/M)*m/(h*(q+z))*u,(M-t[s])/(1+Et*Et*M/(ot*te*d*d)));i[s]-=A,t[s]+=A,n[s]-=Et*f*A,y+=Et*f*A}}else{const g=Math.min(e[s],w*e[s]*u);e[s]-=g,r[s]+=g;const v=2*Math.PI*Ce*p*m/(h*At)+zn*p/At*w*(e[s]+r[s]),b=Math.min(i[s],v*u,ot*p/At);i[s]-=b,r[s]+=b,n[s]-=At*f*b,y+=At*f*b}return y}const mm=.31*Oo**(1/3)*d0,_a={sweep:0,vent:0};function qr(n,t,e,a){const o=(Math.PI*a*e/(t*n))**.25,r=Mr(t,a);_a.sweep=Math.PI*e*r*u0/(4*o**3.5),_a.vent=e*(.78/(o*o)+mm*Math.sqrt(r/Do)/o**2.75)}function pm(n,t,e,a,o,r,i,s,l,c,h){if(a>=0||n<=1e-9||s+l===0&&a>-75)return!1;qr(n,i,t,e);const{sweep:u,vent:d}=_a,p=Ce*-a+Dt*An*i*(Uo(0,r)-o),f=Math.max(0,2*Math.PI*d*p/(i*(At+zn*a))),y=u*(c+h),x=f+y*(1-p0*a/(At+zn*a));return u*(s+l+.1*c+Math.exp(.09*a)*h)>x}function ym(n,t,e,a,o,r,i,s,l,c,h,u,d,p){const f=n[l]*c,y=f-he,x=1/(ot*c);let w=0;if(!zt().enableHailProcess)return 0;const m=ct().hailGrowth,g=pm(i[l],Xn,tn,y,t[l],h,u,e[l],r[l],a[l],o[l]),v=!g&&y<-2&&y>-35&&p>8&&i[l]>x0&&e[l]+r[l]>2e-4;if(g||v){const q=m*(g?1:.35),z=i[l]*(1-Math.exp(-d*q/y0));i[l]-=z,s[l]+=z}const b=s[l];if(b<=1e-9)return 0;qr(b,u,Fa,ue);const{sweep:k,vent:M}=_a;if(y<0){const q=Math.min(e[l],k*e[l]*d*m),z=Math.min(r[l],k*r[l]*d*m),A=q+z;let C=Math.min(a[l],k*.1*a[l]*d*m),S=Math.min(o[l],k*Math.exp(.09*y)*o[l]*d*m);const T=Ce*-y+Dt*An*u*(Uo(0,h)-t[l]),j=Math.max(0,2*Math.PI*M*T/(u*(At+zn*y))),E=k*(a[l]+o[l]),F=(j+E*(1-p0*y/(At+zn*y)))*d;let _=A;A+C+S>F&&(C=Math.min(a[l],k*a[l]*d*m),S=Math.min(o[l],k*o[l]*d*m),_=Math.min(A,Math.max(0,F-C-S))),e[l]-=q,r[l]+=A-_-z,a[l]-=C,o[l]-=S,s[l]+=_+C+S,n[l]+=At*x*_;const B=Ea(y,h);if(t[l]<B){const R=Et*Et/(Ce*te*f*f),L=1/(u*B*An),O=Math.min(s[l],2*Math.PI*(1-t[l]/B)*M/(u*(R+L))*d,(B-t[l])/(1+Et*Et*B/(ot*te*f*f)));s[l]-=O,t[l]+=O,n[l]-=Et*x*O,w+=Et*x*O}}else{const q=Math.min(e[l],k*e[l]*d);e[l]-=q,r[l]+=q;const z=ct(),A=zt().enableMelting?(2*Math.PI*Ce*y*M/(u*At)+zn*y/At*k*(e[l]+r[l]))*z.meltingRate:0,C=Math.min(s[l],A*d,ot*y/At);s[l]-=C,r[l]+=C,n[l]-=At*x*C,w+=At*x*C}return w}function xm(n,t,e,a,o,r,i,s){const l=At/(ot*i),c=n[r]*i;if(c>=Lo){if(a[r]>0&&c>he){const f=Math.min(a[r],(c-he)*ot/At);o[r]*=1-f/a[r],a[r]-=f,e[r]+=f,n[r]-=l*f}return}if(e[r]>0&&(o[r]+=e[r]/nm,a[r]+=e[r],n[r]+=l*e[r],e[r]=0),a[r]<=0)return;const h=n[r]*i,u=Ea(h-he,s);if(t[r]>=u)return;let d=(t[r]-u)/(1+Et*Et*u/(ot*te*h*h));d=Math.max(d,-a[r]);const p=a[r]>0?1+d/a[r]:0;t[r]-=d,a[r]+=d,n[r]+=Et/(ot*i)*d,d<0&&(o[r]*=Math.max(0,p))}const b0=.15;function wm(n,t,e,a,o,r,i){const s=o>1e-12?175e12/((Math.PI*Pa*Ta/(i*o))**.25*1e3*Math.PI/6):0,l=om(e)*am*Math.max(0,a)+s*r;if(!(l>0))return;const c=l*Ze,h=Math.min(n.qg[t],c),u=Math.min(n.qs[t],c-h);n.qg[t]-=h,n.qs[t]-=u,n.qi[t]+=h+u,n.ni[t]+=(h+u)/Ze}function gm(n,t,e,a,o,r=()=>0,i){const{nx:s,ny:l,nz:c}=n,h=s*l,u=t.rho0[0],{qc:d,qr:p,qi:f,qs:y,qg:x,qh:w}=t;for(let m=0;m<c;m++){const g=t.p0[m],v=a[m],b=t.rho0[m],k=m*h;for(let M=0;M<l;M++){const q=k+M*s;for(let z=0;z<s;z++){const A=q+z;if(d[A]+p[A]+f[A]+y[A]+x[A]+w[A]<1e-10)continue;hm(t.theta,t.qr,t.qg,A,v),v0(t.qi,t.ni,A);const S=t.qc[A];um(t.theta,t.qv,t.qi,t.qs,t.ni,A,v,g,b,e);const T=t.qi[A];dm(t.theta,t.qv,t.qc,t.qi,t.qs,t.qr,A,v,g,b,u,e);const j=t.qr[A];fm(t.theta,t.qv,t.qc,t.qi,t.qs,t.qr,t.qg,A,v,g,b,e);const E=t.theta[A]*v<he?Math.max(0,j-t.qr[A]):0;ym(t.theta,t.qv,t.qc,t.qi,t.qs,t.qr,t.qg,t.qh,A,v,g,b,e,n.wCenter(t.w,z,M,m)),T>0&&(t.ni[A]*=t.qi[A]/T),wm(t,A,t.theta[A]*v-he,Math.max(0,S-t.qc[A]),j,E,b),xm(t.theta,t.qv,t.qc,t.qi,t.ni,A,v,g),v0(t.qi,t.ni,A),t.qv[A]<0&&(t.qv[A]=0),t.qc[A]<0&&(t.qc[A]=0),t.qr[A]<0&&(t.qr[A]=0),t.qi[A]<0&&(t.qi[A]=0),t.qs[A]<0&&(t.qs[A]=0),t.qg[A]<0&&(t.qg[A]=0),t.qh[A]<0&&(t.qh[A]=0)}}}Ca(n,t,t.qi,o,e,null,()=>b0,void 0,i),Ca(n,t,t.qs,o,e,t.snowAccum,(m,g)=>g0(m,g,u),(m,g,v,b)=>{const k=i?i[m]:0;t.theta[m+k*h]*a[k]<=he?t.snowDepth[m]+=b/ja:(t.snowAccum[m]-=b,t.rainAccum[m]+=b)},i),Ca(n,t,t.qg,o,e,t.snowAccum,(m,g)=>kr(m,g),void 0,i),Ca(n,t,t.qh,o,e,t.hailAccum,(m,g)=>Wo(m,g),void 0,i),vm(n,t,e,a,r,i)}function vm(n,t,e,a,o,r){if(!(e>0)||!(a[0]>0))return;const{nx:i,ny:s,nz:l,lv:c}=n,h=i*s;for(let u=0;u<s;u++)for(let d=0;d<i;d++){const p=d+u*i,f=t.snowDepth[p];if(f<=0)continue;let y=0;for(let k=0;k<l;k++){const M=p+k*h;y+=(t.qc[M]+t.qi[M]+.5*(t.qs[M]+t.qg[M]))*t.rho0[k]*c.h[k]}const x=Math.min(1,o(p))*Math.exp(-y/.2),w=r?r[p]:0,m=t.theta[p+w*h]*a[w]-he,g=Math.max(0,m)/6,v=x*(m>-3?1:.25),b=g+v;b<=0||(t.snowDepth[p]=Math.max(0,f-Math.min(f,b*25e-7*e)))}}function bm(n,t,e){const a=Math.max(n.dx,n.dy);return Math.max(e,(t==="spin"?3:1.5)*a)}function Cn(n,t,e){return n<=t?1:n>=e?0:.5+.5*Math.cos(Math.PI*(n-t)/(e-t))}const Mm=268.15,km=1e6;function zr(n,t,e,a,o){const{nx:r,ny:i,nz:s,dx:l,dy:c,lv:h}=n,{kind:u,strength:d}=e,p=bm(n,u,e.radiusM),f=(o==null?void 0:o.x)??Math.min(1,Math.max(0,e.at.x))*n.xExtent,y=(o==null?void 0:o.y)??Math.min(1,Math.max(0,e.at.y))*n.yExtent,x=(k,M)=>n.wrap?k-M*Math.round(k/M):k,w=k=>x(k-f,n.xExtent),m=k=>x(k-y,n.yExtent),g=(k,M)=>a?a[k+r*M]:0,v=(k,M)=>{const q=Math.hypot(k,M)/p;return q>=1?0:Math.cos(.5*Math.PI*q)**2};let b=!1;if(u==="wind"||u==="spin"){const k=(e.fromDeg??270)*Math.PI/180,M=-Math.sin(k)*d,q=-Math.cos(k)*d,z=e.spin??1,A=(S,T)=>{const j=2*Math.hypot(S,T)/p;return z*d*(2/p)*Math.exp(.5*(1-j*j))*Cn(Math.hypot(S,T),.8*p,1.4*p)},C=S=>u==="wind"?Cn(S,2500,4500):Cn(S,5e3,8e3);for(const S of["u","v"]){const T=S==="u",j=T?r+1:r,E=T?i:i+1;for(let F=0;F<E;F++)for(let _=0;_<j;_++){const B=w((_+(T?0:.5))*l),R=m((F+(T?.5:0))*c),L=u==="wind"?v(B,R)*(T?M:q):A(B,R)*(T?-R:B);if(L===0)continue;const O=g(Math.min(r-1,_),Math.min(i-1,F));for(let N=0;N<s;N++){const U=h.zc[N]-O;if(U<0)continue;const I=L*C(U);I!==0&&(t[S][_+j*(F+E*N)]+=I,b=!0)}}}return b}for(let k=0;k<i;k++)for(let M=0;M<r;M++){const q=w((M+.5)*l),z=m((k+.5)*c),A=u==="clear"?Cn(Math.hypot(q,z),.7*p,p):v(q,z);if(A<=0)continue;const C=g(M,k);for(let S=0;S<s;S++){const T=h.zc[S]-C;if(T<0)continue;const j=n.idx(M,k,S),E=t.p0[S],F=Xt(E),_=t.theta[j]*F;if(u==="cold"){const B=A*Cn(T,1500,3500);if(B<=0)continue;if(t.theta[j]-=d*B,S>0){const R=n.wIdx(M,k,S),L=h.zf[S]-C;L>0&&L<3e3&&(t.w[R]=Math.min(t.w[R],-.6*d*A*Math.sin(Math.PI*L/3e3)))}b=!0}else if(u==="moist"){const B=A*Cn(T,2e3,3500)*d,R=.97*Pt(_,E)-t.qv[j];if(B<=0||R<=0)continue;t.qv[j]+=R*B,b=!0}else if(u==="dry"){const B=A*Cn(T,6e3,8e3)*d;if(B<=0)continue;t.qv[j]*=1-.85*B;const R=t.qc[j]*B;t.qc[j]-=R,t.theta[j]-=R*25e5/(ot*F),b=!0}else if(u==="seed"){const B=t.qc[j];if(_>Mm||B<1e-5)continue;const R=A*d,L=B*.8*R;t.qc[j]-=L,t.qi[j]+=L,t.theta[j]+=L*At/(ot*F),t.ni[j]+=Math.min(km*R,t.qi[j]/Ze),b=!0}else{const B=A*d;if(t.qc[j]+t.qr[j]+t.qi[j]+t.qs[j]+t.qg[j]+t.qh[j]<1e-6)continue;const L=1-B;t.qc[j]*=L,t.qr[j]*=L,t.qi[j]*=L,t.qs[j]*=L,t.qg[j]*=L,t.qh[j]*=L,t.ni[j]*=L;const O=.9*Pt(_,E);t.qv[j]>O&&(t.qv[j]+=(O-t.qv[j])*B),b=!0}}}return b}const M0=2.2;function Ar(n,t){return n>1e-9?36.34*ct().rainFallPhys*Math.pow(.001*t*n,.1364)*Math.sqrt(1.2/t):0}function qm(n,t,e,a,o,r){const{nx:i,ny:s,nz:l}=n,c=ct(),h=Math.max(.2,c.microphysicsPace),u=.001*c.autocRate*h,d=5e-4*c.qcrit,p=M0*c.accrRate*h,f=c.evapRain*h,y=i*s,x=Dt/ot;t.precipRate.fill(0);const{qc:w,qr:m}=t;for(let g=0;g<l;g++){const v=t.p0[g],b=o[g],k=t.rho0[g],M=g*y;for(let q=0;q<s;q++){const z=M+q*i;for(let A=0;A<i;A++){const C=z+A;let S=w[C],T=m[C];if(S<1e-10&&T<1e-10)continue;let j=t.qv[C],E=t.theta[C];const F=E*b,_=Math.max(1e-6,Ae(ze(F),v));if(S>d){const B=Math.min(S-d*.5,u*e*(S-d));B>0&&(S-=B,T+=B)}if(S>0&&T>0){const B=Math.min(S,p*S*Math.pow(T,.875)*e);S-=B,T+=B}if(T>0&&j<_){const B=.001*k,R=Math.max(1e-12,B*T),L=1.6+124.9*Math.pow(R,.2046),O=(1-j/_)*L*Math.pow(R,.525)/(B*(54e4+255e6/(v*_)));let N=Math.min(T,_-j,O*f*e);N=rl(E,j,N,v,b),T-=N,j+=N,E-=x*N*E/Math.max(F,1)}t.qv[C]=Math.max(0,j),t.qc[C]=Math.max(0,S),t.qr[C]=Math.max(0,T),t.theta[C]=E}}}Ca(n,t,t.qr,a,e,t.rainAccum,Ar,void 0,r)}const Sr=["west","east","south","north"];function jn(n){return n.map(t=>({...t}))}function Ra(n){return{theta:new Float32Array(n),qv:new Float32Array(n),u:new Float32Array(n),v:new Float32Array(n),p:new Float32Array(n)}}function zm(n,t){const{nz:e}=t,a=Ra(e);for(let o=0;o<e;o++){const r=t.zc[o],i=xo(n,r);a.theta[o]=_i(i.T,i.p),a.qv[o]=cl(i),a.u[o]=i.u,a.v[o]=i.v,a.p[o]=i.p}return a}function Ba(n){const t=jn(n);return{synopticModel:!1,west:jn(t),east:jn(t),south:jn(t),north:jn(t)}}function Am(n,t){const e=Math.max(0,Math.min(1,t));return n==="west"?{xn:0,yn:e}:n==="east"?{xn:1,yn:e}:n==="south"?{xn:e,yn:0}:{xn:e,yn:1}}const $o=8,La=256,Cr=8;class k0{constructor(){P(this,"synopticModel",!1);P(this,"initial",[]);P(this,"untouched",{west:!0,east:!0,south:!0,north:!0});P(this,"evolution",{});P(this,"table",{});P(this,"tableFor",null);P(this,"sampler",null);P(this,"tableStep",-1);P(this,"tableModel",-1);P(this,"nz",0);P(this,"lv",new Ic(1,1));P(this,"frameU",0);P(this,"frameV",0);P(this,"levels",{west:[],east:[],south:[],north:[]});P(this,"humidity",new Float64Array(0));P(this,"profiles",{west:Ra(0),east:Ra(0),south:Ra(0),north:Ra(0)})}}let gt=new k0;function Ia(n,t,e,a){var h;const{nz:o}=t,r=n??Ba(e),i=new k0;i.synopticModel=!!r.synopticModel,i.nz=o,i.lv=t,i.frameU=gt.frameU,i.frameV=gt.frameV,i.initial=a?gt.initial:jn(e);const s=gt,l=JSON.stringify(i.initial),c=[];for(const u of Sr){const d=(h=r[u])!=null&&h.length?r[u]:e,p=JSON.stringify(d);i.untouched[u]=p===l,a&&p===JSON.stringify(s.levels[u])?i.evolution[u]=s.evolution[u]:c.push(u),i.levels[u]=jn(d),i.profiles[u]=zm(d,t)}i.humidity=new Float64Array(o);for(const u of Sr){const{theta:d,qv:p,p:f}=i.profiles[u];for(let y=0;y<o;y++)i.humidity[y]=Math.max(i.humidity[y],mn(d[y],p[y],f[y]))}if(gt=i,a)for(const u of c)a.restart(u)}function Sm(n){return gt.profiles[n]}function q0(n){return gt.humidity[n]??.98}function z0(n){let t=1;for(let e=0;e<n.qv0.length;e++)t=Math.max(t,mn(n.theta0[e],n.qv0[e],n.p0[e]));for(const e of gt.humidity)t=Math.max(t,e);return 1.05*t}function A0(n,t){t?gt.evolution[n]=t:delete gt.evolution[n],gt.table={}}function en(n,t){gt.frameU=n,gt.frameV=t,W1(-n,-t)}const Vo={nz:0,column:vn(0)},Jn=new Float32Array(4);function Cm(n,t,e){const a=e/La,o=gt.profiles[t],r=gt.evolution[t],{nz:i,lv:s}=gt,l=gt.synopticModel||gt.untouched[t];Vo.nz!==i&&(Vo.nz=i,Vo.column=vn(i));const c=Vo.column,h=Am(t,a);l&&(gt.sampler??(gt.sampler=new bn(Gt()))).column(h.xn,h.yn,s,c);const u=Bo(i),d=a*($o-1),p=Math.min($o-2,Math.floor(d)),f=d-p;for(let y=0;y<i;y++){const x=o.p[y]>0?o.p[y]:1e5,w=mn(o.theta[y],o.qv[y],x);let m=o.theta[y],g=o.qv[y],v=o.u[y],b=o.v[y];if(Jn.fill(0),l){m+=c.dTheta[y];const M=Pt(yt(m,x),x)*w;g=Math.min(M,Math.max(0,g*c.qScale[y])),v+=c.du[y],b+=c.dv[y]}if(r){const M=p+$o*y;m+=r.theta[M]*(1-f)+r.theta[M+1]*f,g=Math.max(0,g+r.qv[M]*(1-f)+r.qv[M+1]*f),v+=r.u[M]*(1-f)+r.u[M+1]*f,b+=r.v[M]*(1-f)+r.v[M+1]*f}if(u){const M=Yf(h.xn,h.yn,y);m+=M.theta;const q=yt(m,x),z=Pt(q,x);g=Math.min(z*w,Math.max(0,g+M.qv));const A=M.cloud+M.fall>1e-7?Qc(g/z):0;if(A>0){g+=A*Math.min(1,M.cloud/5e-5)*Math.max(0,z-g);const C=Kc(q),S=Kf(q);Jn[0]=A*M.cloud*(1-C),Jn[1]=A*M.fall*(1-S),Jn[2]=A*M.cloud*C,Jn[3]=A*M.fall*S}v+=M.u,b+=M.v}const k=Cr*(e+(La+1)*y);n[k]=m,n[k+1]=g,n[k+2]=v,n[k+3]=b,n.set(Jn,k+4)}}function jr(n,t,e){var l;const a=Math.max(0,Math.min(gt.nz-1,e|0));if(!gt.profiles[n].theta.length)return{theta:300,qv:.01,u:0,v:0,qc:0,qr:0,qi:0,qs:0};const o=Gt();(gt.tableFor!==o||gt.tableStep!==zo()||gt.tableModel!==yr())&&(gt.tableModel=yr(),gt.table={},gt.sampler=null,gt.tableStep=zo(),gt.tableFor=o);const r=(l=gt.table)[n]??(l[n]=new Float32Array(Cr*(La+1)*gt.nz).fill(NaN)),i=Math.round(Math.max(0,Math.min(1,t))*La),s=Cr*(i+(La+1)*a);return Number.isNaN(r[s])&&Cm(r,n,i),{theta:r[s],qv:r[s+1],u:r[s+2]+gt.frameU,v:r[s+3]+gt.frameV,qc:r[s+4],qr:r[s+5],qi:r[s+6],qs:r[s+7]}}const jm=["theta","qv","u","v","qc","qr","qi","qs"];function Tm(n,t,e){return jr(n,t,e)}function Pm(n,t,e,a,o,r,i){const s=[];if(n===0&&r>0&&s.push({edge:"west",along:t/Math.max(1,a-1)}),n===e-1&&r<0&&s.push({edge:"east",along:t/Math.max(1,a-1)}),t===0&&i>0&&s.push({edge:"south",along:n/Math.max(1,e-1)}),t===a-1&&i<0&&s.push({edge:"north",along:n/Math.max(1,e-1)}),!s.length)return null;const l={theta:0,qv:0,u:0,v:0,qc:0,qr:0,qi:0,qs:0};for(const c of s){const h=jr(c.edge,c.along,o);for(const u of jm)l[u]+=h[u]/s.length}return l}function Ho(n,t,e){const a=jr(n,t,e);return{u:a.u,v:a.v}}const S0=4,Tr=30,Fm=1/300,Em=1500,_m=2500,Xo=4,Jo=8,Rm=1500;function C0(n){return Xo+S0*Jo*n}function Da(n,t,e){const a=Math.min(1,Math.max(0,(e-n)/(t-n)));return a*a*(3-2*a)}function j0(n,t){return Da(t,1.2*t,n)*(1-Da(1.7*t,2*t,n))}function Bm(n){return Math.max(1500,2.5*Math.max(n.dx,n.dy))}function T0(n,t,e,a=0,o=0){const{nx:r,ny:i,nz:s,dx:l,dy:c,lv:h}=n,u=Math.max(l,c);if(!e.length||u>Rm)return null;const d=Bm(n),p=new Float32Array(C0(s));let f=0;for(const y of[...e].sort((x,w)=>w.wind-x.wind)){if(f>=S0)break;const x=y.x-a,w=y.y-o;if(!n.wrap&&(x<d||w<d||x>n.xExtent-d||w>n.yExtent-d))continue;const m=Math.max(y.core,.6*u),g=Math.max(Em,y.base),v=Math.ceil(2*d/l),b=Math.ceil(2*d/c);for(let k=0;k<s;k++){const M=h.zc[k],q=1-Da(g,g+_m,M);if(q<=0)break;const z=Math.min(1,M/Math.max(300,y.base)),A=x+(y.topX-y.x)*z,C=w+(y.topY-y.y)*z,S=Math.floor(A/l),T=Math.floor(C/c),j=2*y.wind*y.core*q;let E=0,F=0,_=0;const B=N=>{for(let U=T-b;U<=T+b;U++)for(let I=S-v;I<=S+v;I++){if(!n.wrap&&(U<0||I<0||U>=i||I>=r))continue;const D=(I+.5)*l-A,G=(U+.5)*c-C,J=Math.hypot(D,G);if(J>=2*d)continue;const Y=n.nearI(I),W=n.nearJ(U);N(D,G,J,n.uCenter(t.u,Y,W,k),n.vCenter(t.v,Y,W,k))}};if(B((N,U,I,D,G)=>{I>d||(E+=D,F+=G,_++)}),!_)continue;E/=_,F/=_;let R=0,L=0;B((N,U,I,D,G)=>{if(I<1)return;const J=y.spin*(N*(G-F)-U*(D-E))/I;if(I<d){const Y=j*I/(I*I+m*m)-J;Y>0&&(R+=I*Y*(1-Da(.7*d,d,I)))}else J>0&&(L+=I*J*j0(I,d))});const O=L>0?Math.min(Fm,R/Tr/L):0;p.set([A,C,E,F,j,O,m*m,y.spin],Xo+Jo*(f*s+k))}f++}return p[0]=f,p[1]=d,f?p:null}function P0(n,t,e,a,o,r,i,s){if(t<r){const l=e*t/(t*t+a)-n;return l>0?l*i*(1-Da(.7*r,r,t)):0}return n>0?-n*Math.min(1,o*s)*j0(t,r):0}function Lm(n,t,e,a){const{nx:o,ny:r,nz:i,dx:s,dy:l}=n,c=e[1],h=1-Math.exp(-a/Tr),{u,v:d}=t;for(let p=0;p<e[0];p++)for(let f=0;f<i;f++){const y=Xo+Jo*(p*i+f),x=e[y+4];if(x<=0)continue;const w=e[y],m=e[y+1],g=e[y+2],v=e[y+3],b=Math.ceil(2*c/s)+1,k=Math.ceil(2*c/l)+1,M=Math.floor(w/s),q=Math.floor(m/l),z=e[y+7],A=[],C=[];for(let S=q-k;S<=q+k;S++)for(let T=M-b;T<=M+b;T++){if(!n.wrap&&(S<1||T<1||S>=r-1||T>=o-1))continue;const j=n.nearI(T),E=n.nearJ(S),F=n.nearI(j-1),_=n.nearJ(E-1);{const B=T*s-w,R=(S+.5)*l-m,L=Math.hypot(B,R);if(L>1&&L<2*c){const O=n.uIdx(j,E,f),N=.5*(n.vCenter(d,F,E,f)+n.vCenter(d,j,E,f)),U=z*(B*(N-v)-R*(u[O]-g))/L;A.push([O,-z*R*P0(U,L,x,e[y+6],e[y+5],c,h,a)/L])}}{const B=(T+.5)*s-w,R=S*l-m,L=Math.hypot(B,R);if(L>1&&L<2*c){const O=n.vIdx(j,E,f),N=.5*(n.uCenter(u,j,_,f)+n.uCenter(u,j,E,f)),U=z*(B*(d[O]-v)-R*(N-g))/L;C.push([O,z*B*P0(U,L,x,e[y+6],e[y+5],c,h,a)/L])}}}for(const[S,T]of A)u[S]+=T;for(const[S,T]of C)d[S]+=T}if(n.wrap)for(let p=0;p<i;p++){for(let f=0;f<r;f++)u[n.uIdx(o,f,p)]=u[n.uIdx(0,f,p)];for(let f=0;f<o;f++)d[n.vIdx(f,r,p)]=d[n.vIdx(f,0,p)]}}const Im=n=>`
${n}
@group(1) @binding(0) var<storage, read> uIn: array<f32>;
@group(1) @binding(1) var<storage, read> vIn: array<f32>;
@group(1) @binding(2) var<storage, read> drive: array<f32>;
@group(1) @binding(3) var<storage, read_write> u: array<f32>;
@group(1) @binding(4) var<storage, read_write> v: array<f32>;

fn ringShare(r: f32, R: f32) -> f32 {
  return smoothstep(R, 1.2 * R, r) * (1.0 - smoothstep(1.7 * R, 2.0 * R, r));
}

fn push(along: f32, r: f32, gamma: f32, a2: f32, drain: f32, R: f32) -> f32 {
  if (r < R) {
    let lack = gamma * r / (r * r + a2) - along;
    return max(lack, 0.0) * (1.0 - exp(-par.dt / ${Tr}.0)) * (1.0 - smoothstep(0.7 * R, R, r));
  }
  return -max(along, 0.0) * min(1.0, drain * par.dt) * ringShare(r, R);
}

/** Offset from a vortex, the short way round on a wrapped map. */
fn offset(p: vec2<f32>, c: vec2<f32>) -> vec2<f32> {
  let d = p - c;
  if (par.wrap < 0.5) { return d; }
  let side = vec2<f32>(par.nx * par.dx, par.ny * par.dy);
  return d - side * round(d / side);
}

@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let k = i32(id.z);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  let nu = i32(par.nxPlus1);
  let nv = i32(par.nyPlus1);
  if (i > nx || j > ny || k >= nz) { return; }
  let R = drive[1];
  let wrapped = par.wrap > 0.5;
  let isU = j < ny && (wrapped || (i > 0 && i < nx && j > 0 && j < ny - 1));
  let isV = i < nx && (wrapped || (j > 0 && j < ny && i > 0 && i < nx - 1));
  var du = 0.0;
  var dv = 0.0;
  for (var n = 0; n < i32(drive[0]); n++) {
    let o = ${Xo} + ${Jo} * (n * nz + k);
    let gamma = drive[o + 4];
    if (gamma <= 0.0) { continue; }
    let c = vec2<f32>(drive[o], drive[o + 1]);
    let mean = vec2<f32>(drive[o + 2], drive[o + 3]);
    let drain = drive[o + 5];
    let a2 = drive[o + 6];
    let spin = drive[o + 7];
    if (isU) {
      let d = offset(vec2<f32>(f32(i) * par.dx, (f32(j) + 0.5) * par.dy), c);
      let r = length(d);
      if (r > 1.0 && r < 2.0 * R) {
        let a = nearCell(i - 1, nx);
        let b = nearCell(i, nx);
        let vv = 0.25 * (vIn[a + nx * (j + nv * k)] + vIn[a + nx * (j + 1 + nv * k)]
          + vIn[b + nx * (j + nv * k)] + vIn[b + nx * (j + 1 + nv * k)]);
        let along = spin * (d.x * (vv - mean.y) - d.y * (uIn[i + nu * (j + ny * k)] - mean.x)) / r;
        du += -spin * d.y / r * push(along, r, gamma, a2, drain, R);
      }
    }
    if (isV) {
      let d = offset(vec2<f32>((f32(i) + 0.5) * par.dx, f32(j) * par.dy), c);
      let r = length(d);
      if (r > 1.0 && r < 2.0 * R) {
        let a = nearCell(j - 1, ny);
        let b = nearCell(j, ny);
        let uu = 0.25 * (uIn[i + nu * (a + ny * k)] + uIn[i + 1 + nu * (a + ny * k)]
          + uIn[i + nu * (b + ny * k)] + uIn[i + 1 + nu * (b + ny * k)]);
        let along = spin * (d.x * (vIn[i + nx * (j + nv * k)] - mean.y) - d.y * (uu - mean.x)) / r;
        dv += spin * d.x / r * push(along, r, gamma, a2, drain, R);
      }
    }
  }
  if (du != 0.0) { let q = i + nu * (j + ny * k); u[q] = u[q] + du; }
  if (dv != 0.0) { let q = i + nx * (j + nv * k); v[q] = v[q] + dv; }
}
`;function F0(n,t,e,a){const{nx:o,ny:r,nz:i,lv:s}=n,l=Math.max(1,o-1),c=Math.max(1,r-1),h=new bn(e),u=new bn(a),d=vn(i),p=vn(i),f=Array.from({length:i},(g,v)=>mn(t.theta0[v],t.qv0[v],t.p0[v])),y=new Float32Array(n.n),x=new Float32Array(n.n);for(let g=0;g<r;g++)for(let v=0;v<o;v++){h.column(v/l,g/c,s,d),u.column(v/l,g/c,s,p);for(let b=0;b<i;b++){const k=v+g*o+b*o*r,M=p.dTheta[b]-d.dTheta[b];y[k]=p.du[b]-d.du[b],x[k]=p.dv[b]-d.dv[b];const q=d.qScale[b]>1e-6?p.qScale[b]/d.qScale[b]:1;if(M===0&&q===1)continue;t.theta[k]+=Math.max(-9,Math.min(9,M));const z=t.p0[b],A=Pt(yt(t.theta[k],z),z)*f[b];t.qv[k]=Math.min(A,Math.max(0,t.qv[k]*q))}}const w=new Float32Array(n.nu),m=new Float32Array(n.nv);Yi(n,y,x,w,m);for(let g=0;g<n.nu;g++)t.u[g]+=w[g];for(let g=0;g<n.nv;g++)t.v[g]+=m[g]}const Dm=.2,E0=.005,Om=8,Nm=.2,_0=2e-5,R0=4*9.81*ue/(3*gr);function Gm(n,t,e,a,o){const{nx:r,ny:i,nz:s}=n,l=r*i,c=1+Nm*Math.min(1,Math.max(n.dx,n.dy)/1e3);let h=0,u=0,d=0,p=0;for(let x=1;x<s-1;x++){const w=a+l*x,m=t.theta[w]*e[x]-273.15;if(m>-5)continue;if(m<-35)break;const g=.5*(t.w[w]+t.w[w+l]);if(g<Om)continue;const v=Math.max(.2,t.rho0[x]);h=Math.max(h,(g*c)**2*v/R0),u+=v*(t.qc[w]+t.qr[w]),p+=v,d++}if(!d)return 0;const f=u/d*Math.sqrt(R0/(p/d))/(2*ue),y=(Math.sqrt(E0)+.5*f*o)**2;return Math.min(Dm,h,y)}function Um(n,t){return .007*(Math.max(0,t)/3500)/(1+n/.03)}function Oa(n,t,e){const{nx:a,ny:o,nz:r,lv:i}=n,s=a*o,l=new Float32Array(s),c=new Float32Array(s),h=Float64Array.from({length:r},(p,f)=>Xt(t.p0[f])),u=10*ct().hailLimitCm;for(let p=0;p<r;p++)for(let f=0;f<s;f++){const y=t.qh[f+s*p]*t.rho0[p];y>c[f]&&(c[f]=y)}const d=new Uint8Array(s);for(let p=0;p<s;p++){if(d[p]||c[p]<=_0)continue;const f=[p];d[p]=1;let y=E0,x=0;for(let w=0;w<f.length;w++){const m=f[w],g=m%a,v=m/a|0;x=Math.max(x,c[m]);const b=e?Math.min(1,Math.abs(e[m])/600):0;y=Math.max(y,Gm(n,t,h,m,900+1500*b));for(let k=Math.max(0,v-1);k<=Math.min(o-1,v+1);k++)for(let M=Math.max(0,g-1);M<=Math.min(a-1,g+1);M++){const q=M+k*a;d[q]||c[q]<=_0||(d[q]=1,f.push(q))}}for(const w of f){let m=0;for(;m<r-1&&t.theta[w+s*m]*h[m]>273.15;)m++;const g=y*Math.pow(c[w]/x,.3);l[w]=Math.min(u,1e3*Math.max(0,g-Um(g,i.zf[m])))}}return l}const Pr=2300,Fr=4e3,Wm=.3;function Yo(n,t,e,a=Fr,o=2){const{nx:r,ny:i,dx:s,dy:l,base:c,wrap:h}=n,u=(q,z)=>h?c[(q%r+r)%r+r*((z%i+i)%i)]:q<0||z<0||q>=r||z>=i?-1:c[q+r*z],d=q=>q>=0&&q<=Pr,p=[];let f=null;const y=Math.ceil(a/s),x=Math.ceil(a/l),w=Math.floor(t/s),m=Math.floor(e/l);for(let q=m-x;q<=m+x;q++)for(let z=w-y;z<=w+y;z++){const A=u(z,q);if(!d(A))continue;const C=Math.min((z+.8)*s,Math.max((z+.2)*s,t)),S=Math.min((q+.8)*l,Math.max((q+.2)*l,e)),T=Math.hypot(C-t,S-e);if(T>a)continue;const j=[u(z-1,q),u(z+1,q),u(z,q-1),u(z,q+1)].filter(F=>!d(F)).length,E={x:C,y:S,base:A,cost:T+o*A+500*j};p.push(E),(!f||E.cost<f.cost)&&(f=E)}if(!f)return null;let g=0,v=0,b=0,k=0;for(const q of p){if(Math.abs(q.x-f.x)>1.5*s||Math.abs(q.y-f.y)>1.5*l)continue;const z=Math.exp((f.cost-q.cost)/250);g+=z,v+=z*q.x,b+=z*q.y,k+=z*q.base}const M={x:v/g,y:b/g,base:k/g};return d(u(Math.floor(M.x/s),Math.floor(M.y/l)))?M:f}const Er=[29,38,49.6,60.8,74.2,89.4][0],$m=16;function Vm(n,t=Er){const e=Math.max(1,n/t);return e+Math.sqrt(e*e-1)}const Hm=3e3,Xm=7e3,B0=250,L0=Pr,Jm=1500,Ym=5,I0=240,Km=2500,Qm=1200,Zm=8e3,D0=.8,tp=40,ep=-6,np=15,ap=500,O0=.5,N0=4,op=40,ip=10,_r=90,rp=60,sp=30;function Ge(n,t,e=2e3,a=5e3){const{nx:o,ny:r,nz:i,lv:s}=n,l=new Float32Array(o*r),c=Math.max(0,Math.floor(s.faceOf(e))),h=Math.min(i-2,Math.ceil(s.faceOf(a))),u=n.wrap?0:1;for(let d=c;d<=h;d++)for(let p=u;p<r-u;p++)for(let f=u;f<o-u;f++){const y=n.wCenter(t.w,f,p,d);y>0&&(l[f+o*p]+=y*G0(n,t,f,p,d)*s.h[d])}return l}function G0(n,t,e,a,o){return(n.vCenter(t.v,n.nearI(e+1),a,o)-n.vCenter(t.v,n.nearI(e-1),a,o))/(2*n.dx)-(n.uCenter(t.u,e,n.nearJ(a+1),o)-n.uCenter(t.u,e,n.nearJ(a-1),o))/(2*n.dy)}function U0(n,t){const{nx:e,ny:a,nz:o,lv:r}=n,i=new Float32Array(e*a),s=n.wrap?0:1;for(let l=s;l<a-s;l++)for(let c=s;c<e-s;c++){const h=nt(e,c,l),u=Math.min(o-1,h+Math.max(1,Math.round(r.span(h,1e3))));let d=0;for(let p=h;p<u;p++)d+=G0(n,t,c,l,p)*r.h[p];i[c+e*l]=u>h?d/(r.zf[u]-r.zf[h]):0}return i}function lp(n,t,e=Ge(n,t),a=Rr(n,t)){const{nx:o,ny:r,nz:i,dx:s,dy:l,lv:c}=n,h=Math.max(s,l);if(h>Hm)return[];const u=U0(n,t),d=[],p=n.wrap?0:3,f=Math.max(2,Math.round(5e3/h)),y=Math.max(1500,2*h);for(let x=p;x<r-p;x++)for(let w=p;w<o-p;w++){const m=w+o*x,g=u[m];if(Math.abs(g)<.0012)continue;const v=g>0?1:-1;let b=!0,k=0,M=0,q=0;for(let W=-2;W<=2;W++)for(let X=-2;X<=2;X++){const $=Math.max(0,u[n.nearI(w+X)+o*n.nearJ(x+W)]*v);$>g*v&&Math.max(Math.abs(X),Math.abs(W))<2&&(b=!1),k+=$*$,M+=$*$*X,q+=$*$*W}if(!b)continue;let z=0,A=-1;for(let W=x-f;W<=x+f;W++)for(let X=w-f;X<=w+f;X++){const $=n.nearI(X)+o*n.nearJ(W),it=e[$]*v;it>z&&(z=it,A=$)}if(z/=Math.max(1,1e3/h),z<B0*.5)continue;let C=0;for(let W=0;W<i;W++)C=Math.max(C,t.w[A+o*r*W]);const S=w+M/k,T=x+q/k,j=nt(o,w,x),E=Math.min(i-2,j+Math.floor(c.span(j,400))),F=W0(n,t,S,T,E,y),_=W0(n,t,S,T,E,y*1.5),B=Math.max(F.swirl*v*y,_.swirl*v*y*1.5);if(B<=0)continue;const R=Math.min(i-1,j+Math.max(1,Math.round(c.span(j,1e3)))),L=Math.max(1,Math.round(1500/h));let O=0;for(let W=-L;W<=L;W++)for(let X=-L;X<=L;X++){const $=n.nearI(w+X),it=n.nearJ(x+W);O=Math.max(O,t.w[$+o*(it+r*R)])}let N=0,U=0;const I=Math.min(i-1,j+Math.round(c.span(j,6e3)));for(let W=j;W<=I;W++){const X=c.h[W]/(c.zf[I+1]-c.zf[j]);N+=n.uCenter(t.u,w,x,W)*X,U+=n.vCenter(t.v,w,x,W)*X}const D=(S+.5)*s,G=(T+.5)*l,J=Yo(a,D,G),Y=J?Br(J,D,G):{x:D,y:G};d.push({...Y,spin:v,momentum:B,radius:y,inflow:Math.max(F.inward,_.inward),lift:O,storm:C,base:(J==null?void 0:J.base)??4e3,topX:(J==null?void 0:J.x)??D,topY:(J==null?void 0:J.y)??G,meanU:N,meanV:U,sfcU:n.uCenter(t.u,w,x,j),sfcV:n.vCenter(t.v,w,x,j),helicity:z,cold:t.theta[w+o*(x+r*j)]-t.theta0[j]})}return d.sort((x,w)=>w.momentum-x.momentum),d.filter((x,w)=>d.slice(0,w).every(m=>{const g=n.wrap?Ko(m.x-x.x,n.xExtent):m.x-x.x,v=n.wrap?Ko(m.y-x.y,n.yExtent):m.y-x.y;return m.spin!==x.spin||Math.hypot(g,v)>4e3}))}function Ko(n,t){return n-t*Math.round(n/t)}function W0(n,t,e,a,o,r){let s=0,l=0;for(let c=0;c<16;c++){const h=Math.cos(c/16*2*Math.PI),u=Math.sin(c/16*2*Math.PI),d=e+h*r/n.dx,p=a+u*r/n.dy,f=n.wrap?d:Math.min(n.nx-1.001,Math.max(0,d)),y=n.wrap?p:Math.min(n.ny-1.001,Math.max(0,p)),x=Math.floor(f),w=Math.floor(y);let m=0,g=0;for(let v=0;v<2;v++)for(let b=0;b<2;b++){const k=(b?f-x:1-f+x)*(v?y-w:1-y+w);m+=k*n.uCenter(t.u,n.nearI(x+b),n.nearJ(w+v),o),g+=k*n.vCenter(t.v,n.nearI(x+b),n.nearJ(w+v),o)}s+=(g*h-m*u)/16,l-=(m*h+g*u)/16}return{swirl:s,inward:l}}function Rr(n,t){const{nx:e,ny:a,nz:o,dx:r,dy:i,lv:s}=n,l=new Float32Array(e*a).fill(-1);for(let c=0;c<a;c++)for(let h=0;h<e;h++){const u=nt(e,h,c),d=u+Math.ceil(s.span(u,Pr)),p=Math.min(o-1,d+Math.ceil(s.span(Math.min(o-1,d),500)));let f=-1;for(let y=u;y<=p;y++)if(t.qc[h+e*(c+a*y)]>15e-5?f<0&&(f=y):f=-1,!(f<0||s.zf[y+1]-s.zf[f]<499.99)){l[h+e*c]=Math.max(250,s.zf[f]-s.zf[u]);break}}return{nx:e,ny:a,dx:r,dy:i,base:l,wrap:n.wrap}}function Br(n,t,e,a=D0){const o=Math.hypot(t-n.x,e-n.y),r=o>0?Math.min(1,a*n.base/o):0;return{x:n.x+(t-n.x)*r,y:n.y+(e-n.y)*r}}const Lr={east:0,north:0,groundEast:0,groundNorth:0};class cp{constructor(){P(this,"vortices",[]);P(this,"ripe",[]);P(this,"spent",[]);P(this,"tracks",[]);P(this,"nextId",1);P(this,"time",0);P(this,"lastSeen",-1/0);P(this,"frame",Lr);P(this,"extentX",1/0);P(this,"extentY",1/0)}clear(t=0){this.vortices=[],this.ripe=[],this.spent=[],this.tracks=[],this.nextId=1,this.time=t,this.lastSeen=-1/0}stop(){for(const t of this.vortices)t.onGround&&(t.onGround=!1,this.mark(t,this.time,!0));this.vortices=[],this.ripe=[],this.spent=[]}enter(t){var o,r,i,s;const e=(((o=t.move)==null?void 0:o.u)??0)-(((r=this.frame.move)==null?void 0:r.u)??0),a=(((i=t.move)==null?void 0:i.v)??0)-(((s=this.frame.move)==null?void 0:s.v)??0);for(const l of this.vortices)l.u-=e,l.v-=a,l.driftU-=e,l.driftV-=a;for(const l of this.spent)l.u-=e,l.v-=a;this.frame=t}gap(t,e){const a=e.x-t.x,o=e.y-t.y;return this.frame.wrap?{x:Ko(a,this.extentX),y:Ko(o,this.extentY)}:{x:a,y:o}}observe(t,e,a,o,r=Lr,i){this.advance(a),this.enter(r),this.extentX=(i==null?void 0:i.x)??t.xExtent,this.extentY=(i==null?void 0:i.y)??t.yExtent;const s=Math.min(120,Math.max(1,a-this.lastSeen));if(this.lastSeen=a,!zt().enableTornadoes)return;const l=Rr(t,e),c=lp(t,e,o,l).map(d=>({...d,x:d.x+r.east,y:d.y+r.north,topX:d.topX+r.east,topY:d.topY+r.north,momentum:d.momentum*ct().tornadoStrength})),h=new Set;for(const d of this.vortices){if(d.feed=null,d.led=!1,d.stage==="dying")continue;let p=null,f=3e3+Math.max(t.dx,t.dy);for(const m of c){if(m.spin!==d.spin||h.has(m))continue;const g=this.gap(d,m),v=Math.hypot(g.x,g.y);v<f&&(f=v,p=m)}if(!p)continue;h.add(p),V0(p,.6)&&(d.feed=p),d.led=!0;const y=this.gap(d,p),x=d.x+y.x,w=d.y+y.y;up(d,{...p,x,y:w,topX:x+p.topX-p.x,topY:w+p.topY-p.y},s),r.wrap&&this.bringRound(d)}const u=[];for(const d of c){if(this.vortices.length>=N0)break;if(h.has(d))continue;const p=w=>{const m=this.gap(w,d);return Math.hypot(m.x,m.y)},f=this.ripe.filter(w=>w.spin===d.spin&&p(w)<Km).sort((w,m)=>p(w)-p(m))[0],y=V0(d,1),x=f?f.time+(y?Math.min(60,s):-2*s):0;if(!(!y&&x<=0)){if(x<I0||!y){u.push({x:d.x,y:d.y,u:0,v:0,spin:d.spin,time:Math.min(x,I0)});continue}this.spent.some(w=>p(w)<Zm)||this.vortices.some(w=>{const m=this.gap(w,d);return Math.hypot(m.x,m.y)<4e3})||this.vortices.push(this.make(d))}}this.ripe=u,this.hang(l,r,s)}hang(t,e,a){for(const o of this.vortices){const r=o.topX-e.east,i=o.topY-e.north;if(!t.wrap&&(r<0||i<0||r>t.nx*t.dx||i>t.ny*t.dy))continue;const s=Yo(t,r,i,Fr,Wm);if(!s){o.bare+=a,o.bare>tp&&(o.stage="dying");continue}if(o.bare=0,o.feed)continue;o.led||$0(o,s.x-r,s.y-i,a,rp);const l=1-Math.exp(-a/40);if(o.topX+=l*(s.x-r),o.topY+=l*(s.y-i),o.base+=l*(s.base-o.base),o.stage==="dying")continue;const c=D0*(1-.5*Math.min(1,o.wind/60)),h=Br({x:o.topX,y:o.topY,base:o.base},o.x,o.y,c);o.pullX=h.x-o.x,o.pullY=h.y-o.y,o.pullTime=sp}}make(t){return{id:this.nextId++,x:t.x,y:t.y,topX:t.topX,topY:t.topY,base:t.base,u:t.meanU,v:t.meanV,wind:0,peakWind:0,core:ap,width:0,spin:t.spin,stage:"forming",onGround:!1,age:0,rain:0,momentum:t.momentum*O0*.6,feed:t,led:!0,starved:0,bare:0,driftU:t.sfcU,driftV:t.sfcV,pullX:0,pullY:0,pullTime:_r,forced:0,forcedWind:0}}force(t,e,a,o=Lr,r=1,i,s){if(!zt().enableTornadoes)return!1;const{nx:l,ny:c,nz:h,dx:u,dy:d,lv:p}=t,f=Rr(t,e),y=Math.min(h-1,Math.round(p.faceOf(3e3)));let x=l>>1,w=c>>1,m=0;for(let A=3;A<c-3;A++)for(let C=3;C<l-3;C++){const S=t.uCenter(e.u,C,A,y),T=t.vCenter(e.v,C,A,y),j=(S>0?l-C:C)*u-600*Math.abs(S),E=(T>0?c-A:A)*d-600*Math.abs(T),F=o.wrap||Math.min(j,E)>0;if(s&&Math.hypot((C+.5)*u-s.x,(A+.5)*d-s.y)>s.reach)continue;const _=Math.max(.1,e.w[t.wIdx(C,A,y)])*(F?1:.2);_>m&&Yo(f,(C+.5)*u,(A+.5)*d,Fr/2)&&(m=_,x=C,w=A)}const g=m>0?Yo(f,(x+.5)*u,(w+.5)*d):null;if(!g)return!1;const v=nt(l,x,w),b=Math.min(h-1,v+Math.round(p.span(v,6e3)));let k=0,M=0;for(let A=v;A<=b;A++){const C=p.h[A]/(p.zf[b+1]-p.zf[v]);k+=t.uCenter(e.u,x,w,A)*C,M+=t.vCenter(e.v,x,w,A)*C}const q=Br(g,g.x-250,g.y-150),z=this.make({x:q.x+o.east,y:q.y+o.north,spin:i??hp(t,e,x,w)??r,momentum:0,radius:2e3,inflow:0,lift:0,storm:0,base:g.base,topX:g.x+o.east,topY:g.y+o.north,meanU:k,meanV:M,sfcU:t.uCenter(e.u,x,w,v),sfcV:t.vCenter(e.v,x,w,v),helicity:0,cold:0});return z.feed=null,z.led=!1,z.core=400,z.forced=900,z.forcedWind=a,this.enter(o),this.extentX=Math.max(this.extentX===1/0?0:this.extentX,o.east+t.xExtent),this.extentY=Math.max(this.extentY===1/0?0:this.extentY,o.north+t.yExtent),this.vortices.length>=N0&&this.vortices.shift(),this.vortices.push(z),!0}advance(t){t<this.time-1&&this.clear(t),zt().enableTornadoes||this.stop();let e=Math.min(600,t-this.time);for(this.time=t;e>1e-6;){const a=Math.min(5,e);e-=a;for(const o of this.spent)o.x+=o.u*a,o.y+=o.v*a,o.time-=a;for(const o of this.vortices)this.stepVortex(o,a,t-e),this.frame.wrap&&this.bringRound(o)}this.spent=this.spent.filter(a=>a.time>0),this.vortices=this.vortices.filter(a=>a.x<0||a.y<0||a.x>this.extentX||a.y>this.extentY?!1:a.stage==="dying"?a.wind>12&&a.core>14?!0:(a.peakWind>0&&!a.forcedWind&&this.spent.push({x:a.topX,y:a.topY,u:a.u,v:a.v,spin:a.spin,time:Qm}),!1):a.onGround||a.starved<240)}bringRound(t){if(this.extentX===1/0||this.extentY===1/0)return;const e=-this.extentX*Math.floor(t.x/this.extentX),a=-this.extentY*Math.floor(t.y/this.extentY);if(e===0&&a===0||(t.x+=e,t.topX+=e,t.y+=a,t.topY+=a,!t.onGround))return;const o=this.tracks.filter(r=>r.id===t.id).pop();o&&(o.onGround=!1),this.startTrack(t)}startTrack(t){this.tracks.push({id:t.id,spin:t.spin,peakWind:0,maxWidth:0,length:0,onGround:!0,points:[]}),this.tracks.length>op&&this.tracks.shift()}stepVortex(t,e,a){const o=t.feed;if(t.stage==="dying")t.momentum*=Math.exp(-e/180),t.core*=Math.exp(-e/360);else if(t.forced>0){t.forced-=e;const i=50+2.2*Math.max(0,t.forcedWind-25);t.core+=(i-t.core)*(1-Math.exp(-e/60)),t.momentum+=(t.forcedWind*i-t.momentum)*(1-Math.exp(-e/90)),t.forced<=0&&(t.stage="dying")}else if(o){t.starved=0;const i=Math.min(900,Math.max(240,o.radius/Math.max(.5,o.inflow)));t.momentum+=(o.momentum*O0-t.momentum)*(1-Math.exp(-e/i));const s=Math.min(.02,Math.max(.002,o.lift/1e3)),l=Math.min(110,Math.max(45,1.7*o.storm)),c=Math.max(2*Math.sqrt(np/s),t.momentum/l);t.core+=(c-t.core)*(1-Math.exp(-s/2*e))}else t.starved+=e,t.starved>(t.onGround?90:240)&&(t.stage="dying");t.topX+=t.u*e,t.topY+=t.v*e;const r=1-Math.exp(-e/t.pullTime);t.x+=t.u*e+t.pullX*r,t.y+=t.v*e+t.pullY*r,t.pullX*=1-r,t.pullY*=1-r,t.stage==="dying"&&Math.hypot(t.topX-t.x,t.topY-t.y)<1.4*t.base&&(t.x+=(t.driftU-t.u)*.4*e,t.y+=(t.driftV-t.v)*.4*e),t.wind=t.momentum/Math.max(1,t.core),!t.onGround&&t.stage!=="dying"&&t.wind>=Er?(t.onGround=!0,t.stage="mature",this.startTrack(t)):t.onGround&&t.wind<.75*Er&&(t.onGround=!1,t.stage="dying",this.mark(t,a,!0)),t.width=t.onGround?2*t.core*Vm(t.wind):0,t.onGround&&(t.age+=e,t.peakWind=Math.max(t.peakWind,t.wind),this.mark(t,a,!1))}mark(t,e,a){const o=this.tracks.filter(s=>s.id===t.id).pop();if(!o)return;o.peakWind=Math.max(o.peakWind,t.wind),o.maxWidth=Math.max(o.maxWidth,t.width);const r=o.points[o.points.length-1];if(r&&!a&&e-r.t<ip)return;const i={t:e,x:t.x+this.frame.groundEast,y:t.y+this.frame.groundNorth,wind:t.wind,width:a?0:t.width};r&&(o.length+=Math.hypot(i.x-r.x,i.y-r.y)),o.points.push(i)}report(){return{active:this.vortices.filter(t=>t.wind>=$m).map(t=>({id:t.id,x:t.x,y:t.y,topX:t.topX,topY:t.topY,base:t.base,u:t.u,v:t.v,wind:t.wind,peakWind:t.peakWind,core:t.core,width:t.width,spin:t.spin,stage:t.stage,onGround:t.onGround,age:t.age,rain:t.rain})),tracks:this.tracks.map(t=>({...t,onGround:this.vortices.some(e=>e.id===t.id&&e.onGround)}))}}}function hp(n,t,e,a){const o=Ge(n,t),r=Math.max(1,Math.round(3e3/Math.max(n.dx,n.dy)));let i=0;for(let s=Math.max(0,a-r);s<=Math.min(n.ny-1,a+r);s++)for(let l=Math.max(0,e-r);l<=Math.min(n.nx-1,e+r);l++){const c=o[l+n.nx*s];Math.abs(c)>Math.abs(i)&&(i=c)}return Math.abs(i)<30?null:i>0?1:-1}function $0(n,t,e,a,o){const r=Math.min(.25,a/(4*o))/o;n.u+=r*t,n.v+=r*e;const i=Math.hypot(n.u,n.v);i>35&&(n.u*=35/i,n.v*=35/i)}function up(n,t,e){n.pullX=t.x-n.x,n.pullY=t.y-n.y,n.pullTime=_r,$0(n,n.pullX,n.pullY,e,_r),t.base<=L0&&(n.topX+=.3*(t.topX-n.topX),n.topY+=.3*(t.topY-n.topY),n.base+=.25*(t.base-n.base)),n.driftU=t.sfcU,n.driftV=t.sfcV}function V0(n,t){return n.momentum>=Xm*t&&n.helicity>=B0*t&&n.inflow>(t<1?-.3:.3)&&n.lift>=Ym*t&&n.base<=(t<1?L0:Jm)&&n.cold>=ep-(t<1?1.5:0)}const Ir=-30,H0=20400,Dr=2.5,X0=Dr**.75,J0=5400,Y0=34500,K0=22,Q0=4.46,Z0=83,th=65e3,eh=363,nh=49e3,ah=5,oh=2,ih=10,rh=1.5;function Qo(n){const t=Math.sqrt(n);return n*t*Math.sqrt(t)}function dp(n){return H0*(n<Dr?Qo(n):X0*n)}function sh(n,t){const e=n*n*n,a=Z0*e/(1+e/th),o=eh*e/(1+e/nh);return a+(o-a)*t}function fp(n,t,e){const a=Math.max(ah,t),o=n/(1+n/oh);return o*sh(a,e)+(n-o)*sh(Math.min(a,ih),e)}function lh(n){return n>.001?10*Math.log10(n):Ir}function Or(n,t,e,a){const o=n.qr[t],r=n.qi[t],i=n.qs[t],s=n.qg[t],l=n.qh[t];if(!(o>1e-8||r>1e-8||i>1e-8||s>1e-8||l>1e-8))return 0;const c=1e3*n.rho0[e],h=yt(n.theta[t],n.p0[e])-273.15,u=Math.min(1,Math.max(0,h/rh));let d=0;o>0&&(d+=dp(c*o)),r>0&&(d+=K0*Qo(c*r));const p=(i>0?J0*Qo(c*i):0)+(s>0?Y0*Qo(c*s):0);return d+=p*(1+(Q0-1)*u),l>0&&(d+=fp(c*l,a,u)),d}function Na(n,t,e,a){return lh(Or(n,t,e,a))}function Ue(n,t){const{nx:e,ny:a}=n,o=Oa(n,t,Ge(n,t)),r=o.slice();for(let i=0;i<a;i++)for(let s=0;s<e;s++){const l=o[s+e*i];if(l>0)for(let c=Math.max(0,i-1);c<=Math.min(a-1,i+1);c++)for(let h=Math.max(0,s-1);h<=Math.min(e-1,s+1);h++){const u=h+e*c;l>r[u]&&(r[u]=l)}}return r}const ch=18;function hh(n,t,e,a){const{nx:o,ny:r,nz:i}=n,s=o*r;let l=Ir;for(let c=i-1;c>=0;c--){const h=Na(t,e+c*s,c,a);if(h>=ch){const u=c<i-1?(h-ch)/(h-l):0;return n.lv.heightAt(c+u)}l=h}return 0}const mp=10**5.6;function uh(n,t,e,a){const o=n.nx*n.ny;let r=0;const i=e%n.nx;for(let s=nt(n.nx,i,(e-i)/n.nx);s<n.nz;s++){const l=Or(t,e+s*o,s,a);l>1&&(r+=344e-8*Math.pow(Math.min(l,mp),4/7)*n.lv.h[s])}return r}const Qt=n=>Number.isInteger(n)?n.toFixed(1):String(n),pp=`
fn power175(x: f32) -> f32 {
  let r = sqrt(max(x, 0.0));
  return max(x, 0.0) * r * sqrt(r);
}
fn hailPerGram(d: f32, wet: f32) -> f32 {
  let d3 = d * d * d;
  let dry = ${Qt(Z0)} * d3 / (1.0 + d3 / ${Qt(th)});
  let melting = ${Qt(eh)} * d3 / (1.0 + d3 / ${Qt(nh)});
  return mix(dry, melting, wet);
}
fn echoOf(qr: f32, qi: f32, qs: f32, qg: f32, qh: f32, rho: f32, tc: f32, mm: f32) -> f32 {
  let grams = 1000.0 * rho;
  let wet = clamp(tc / ${Qt(rh)}, 0.0, 1.0);
  let water = grams * max(qr, 0.0);
  let rain = ${Qt(H0)} * select(${Qt(X0)} * water, power175(water), water < ${Qt(Dr)});
  let ice = ${Qt(K0)} * power175(grams * qi);
  let soft = ${Qt(J0)} * power175(grams * qs) + ${Qt(Y0)} * power175(grams * qg);
  let d = max(${Qt(ah)}, mm);
  let stones = grams * max(qh, 0.0);
  let large = stones / (1.0 + stones / ${Qt(oh)});
  let hail = large * hailPerGram(d, wet) + (stones - large) * hailPerGram(min(d, ${Qt(ih)}), wet);
  return rain + ice + soft * (1.0 + ${Qt(Q0-1)} * wet) + hail;
}
`,dh={liquid:.15,ice:.04,snow:.01,coarse:.003},yp={liquid:.13,ice:.03,snow:.006,coarse:.002};function Nr(n,t,e,a){return Math.max(0,e*(a.liquid*n.qc[t]+a.ice*n.qi[t]+a.snow*n.qs[t]+a.coarse*(n.qr[t]+n.qg[t]+n.qh[t])))}function fh(n,t,e){return Nr(n,t,e,dh)}function Zo(n,t){const{nx:e,ny:a,nz:o,lv:r}=n,i=e*a,s=new Float32Array(i),l=new Float32Array(i);for(let c=o-1;c>=0;c--){const h=t.rho0[c]*r.h[c]*1e3;for(let u=0;u<i;u++){const d=Nr(t,u+c*i,h,dh);d>0&&(s[u]<1&&(l[u]=r.faceHeight(c+(s[u]+d>=1?Math.min(1,1-(1-s[u])/d):0))),s[u]+=d)}}return{depth:s,top:l}}function mh(n){return n/(13+n)}function ph(n,t){const{nx:e,ny:a,nz:o,lv:r}=n,i=e*a,s=new Float32Array(i);for(let l=0;l<i;l++){let c=1,h=0;for(let d=o-1;d>=0&&c>.01;d--){const p=l+d*i,f=Nr(t,p,t.rho0[d]*r.h[d]*1e3,yp);if(f<=1e-5)continue;const y=Math.exp(-f);h+=c*(1-y)*(yt(t.theta[p],t.p0[d])-273.15),c*=y}const u=t.t2m?t.t2m[l]:yt(t.theta[l],t.p0[0]);s[l]=h+c*(u-273.15)}return s}function yh(){return Gt().latitudeDeg<0?-1:1}function Gr(n,t,e){return Math.min(n.nz-1,Math.max(t,n.lv.levelOf(n.lv.zf[t]+e)))}function Ga(n,t){const e=Math.max(1,Math.round(Gr(n,0,6e3)));let a=0,o=0,r=0;for(let h=0;h<=e;h++){const u=n.lv.h[h]/n.dz;a+=u*t.u0[h],o+=u*t.v0[h],r+=u}const i=t.u0[e]-t.u0[0],s=t.v0[e]-t.v0[0],l=Math.hypot(i,s),c=l>.1?yh()*7.5/l:0;return{u:a/r+c*s,v:o/r-c*i}}function Yn(n,t,e,a,o,r){const i=Gr(n,o,r),s=Math.floor(i),l=Math.min(n.nz-1,s+1),c=i-s,h=n.uCenter(t.u,e,a,s)*(1-c)+n.uCenter(t.u,e,a,l)*c,u=n.vCenter(t.v,e,a,s)*(1-c)+n.vCenter(t.v,e,a,l)*c;return Math.hypot(h-n.uCenter(t.u,e,a,o),u-n.vCenter(t.v,e,a,o))}function Ur(n,t,e,a,o,r,i){const s=Gr(n,o,r);let l=n.uCenter(t.u,e,a,o)-i.u,c=n.vCenter(t.v,e,a,o)-i.v,h=0;for(let u=o+1;u<n.nz&&u-1<s;u++){const d=Math.min(1,s-(u-1)),p=l+d*(n.uCenter(t.u,e,a,u)-i.u-l),f=c+d*(n.vCenter(t.v,e,a,u)-i.v-c);h+=p*c-l*f,l=p,c=f}return h}const xh=le/ot;function Wr(n,t,e){const a=Math.max(1e-6,e),o=Math.min(n,Je(Math.max(1,a*t/(.622+a)))+273.15),r=1/(1/Math.max(1,o-56)+Math.log(n/o)/800)+56,i=a*1e3;return n*Math.pow(Ie/t,.2854*(1-28e-5*i))*Math.exp((3.376/r-.00254)*i*(1+81e-5*i))}function nn(n,t){const e=ze(n);return .622*e/Math.max(t-e,1)}function ti(n,t){return Nt*(1+Dt*t/(le*n))/(ot+Dt*Dt*t/(te*n*n))}const Kn=(n,t)=>n*(1+.608*t);function xp(n,t,e){let a=n;for(let o=0;o<6;o++){const r=nn(a,t),i=Dt*r/(te*a*a);a-=(a-n+Dt/ot*(r-e))/(1+Dt/ot*i)}return Math.min(n,a)}function Ua(n,t,e,a,o,r,i,s){const l={cape:0,cin:0,cape03:0,lcl:0,lfc:0,el:0,index500:0};if(o<2||r>=o-1)return l;const c=n[0]-.5*(n[1]-n[0]),h=Je(Math.max(1,s*t[r]/(.622+s)))+273.15,u=n[r]+125*Math.max(0,i-h);l.lcl=u-c;let d=u>n[r]?i:Hd(i,s,t[r]),p=Nt*(Kn(d,u>n[r]?s:Math.min(s,nn(d,t[r])))/Kn(e[r],a[r])-1),f=0,y=0,x=0,w=0;const m=k=>{y>w&&(w=y,l.lfc=x-c,l.el=k-c,l.cin=f),y=0},g=(k,M,q,z)=>{const A=.5*(q+z)*(M-k);if(A<=0){y>0&&m(k),f-=A;return}if(M<=u)return;y===0&&(x=Math.max(k,u)),y+=A,l.cape+=A;const C=c+3e3;k<C&&(l.cape03+=A*Math.min(1,(C-k)/(M-k)))};let v=0,b=t[r]<=5e4;for(let k=r+1;k<o;k++){const M=n[k-1],q=n[k],z=d,A=.5*(t[k-1]+t[k]),C=Math.max(0,Math.min(q,u)-M);d-=Nt/ot*C;const S=q-M-C;if(S>0){const E=ti(d,nn(d,C>0?A:t[k-1])),F=v>0?1.5*E-.5*v:ti(d-.5*S*E,nn(d-.5*S*E,A));d-=S*F,v=E}const T=q<u?s:Math.min(s,nn(d,t[k])),j=Nt*(Kn(d,T)/Kn(e[k],a[k])-1);if(p*j<0){const E=M+(q-M)*p/(p-j);g(M,E,p,0),g(E,q,0,j)}else g(M,q,p,j);if(p=j,!b&&t[k]<=5e4){const E=Math.log(t[k-1]/5e4)/Math.log(t[k-1]/t[k]);l.index500=e[k-1]+(e[k]-e[k-1])*E-(z+(d-z)*E),b=!0}if(t[k]<3e4&&j<-.5)break}return y>0&&m(n[o-1]),w===0&&(l.cin=0),l}function wh(n,t,e,a){let o=0,r=0,i=0;for(let s=0;s<a&&(s===0||n[s]>=n[0]-1e4);s++)o+=t[s]*Math.pow(Ie/n[s],xh),r+=e[s],i++;return{t:o/i*Math.pow(n[0]/Ie,xh),qv:r/i}}function gh(n,t,e,a){let o=0,r=-1/0;for(let i=0;i<a&&n[i]>=n[0]-3e4;i++){const s=Wr(t[i],n[i],e[i]);s>r&&(r=s,o=i)}return o}function $r(n,t,e,a,o){let r=0,i=1/0;for(let u=0;u<o&&t[u]>=t[0]-4e4;u++){const d=Wr(e[u],t[u],a[u]);d<i&&(i=d,r=u)}let s=xp(e[r],t[r],a[r]);const l=u=>Nt*(1-Kn(s,nn(s,t[u]))/Kn(e[u],a[u]));let c=l(r),h=0;for(let u=r-1;u>=0;u--){const d=n[u+1]-n[u],p=s+.5*d*ti(s,nn(s,t[u+1]));s+=d*ti(p,nn(p,.5*(t[u]+t[u+1])));const f=l(u);h+=.5*(c+f)*d,c=f}return Math.max(0,h)}function Wa(n,t){const e=n.p0.length-1;let a=0;for(;a<e-1&&n.p0[a+1]>t;)a++;const o=Math.log(n.p0[a]/n.p0[a+1]),r=o>0?Math.log(n.p0[a]/t)/o:0;return{k:a,up:Math.min(1,Math.max(0,r))}}function $a(n,t){return n.up<=0?t(n.k):n.up>=1?t(n.k+1):t(n.k)*(1-n.up)+t(n.k+1)*n.up}const wp=[[0,...Le],[1,67,96,117],[2,106,162,106],[3,167,200,206],[4,233,245,245],[5,226,123,18],[6,195,121,210]];function We(n,t,e){return n<t?t:n>e?e:n}function ht(n,t,e,a){return(n+(a-1-t)*e)*4}function vh(n,t,e,a){let o=0;for(;o<t.length-1&&n>t[o+1][0];)o++;const r=t[o],i=t[Math.min(t.length-1,o+1)],s=r[0]===i[0]?0:(n-r[0])/Math.max(1e-6,i[0]-r[0]);e[a]=r[1]+(i[1]-r[1])*s|0,e[a+1]=r[2]+(i[2]-r[2])*s|0,e[a+2]=r[3]+(i[3]-r[3])*s|0,e[a+3]=255}function mt(n,t,e,a,o,r){const s=((Number.isFinite(n)?n:t)-t)/Math.max(1e-6,e-t);vh(We(s,0,1),a,o,r)}function Va(n,t,e,a){mt(n,-t,t,rt.diverging,e,a)}function gp(n,t,e){mt(n,-80,20,rt.cold,t,e)}function vp(n,t){n[t]=Le[0],n[t+1]=Le[1],n[t+2]=Le[2],n[t+3]=255}function Ha(n,t){let e=0,a=1/0;for(let o=0;o<n.p0.length;o++){const r=Math.abs(n.p0[o]-t);r<a&&(a=r,e=o)}return e}function de(n,t,e){return yt(n.theta[t],n.p0[e])}function bp(n,t,e){return Vr(Math.max(0,n.qv[t]),n.p0[e])}function Vr(n,t){if(n<=1e-12)return 100;const e=n*t/(.622+n);return Je(Math.max(1,e))+273.15}function ei(n,t,e){return bh(de(n,t,e),Math.max(0,n.qv[t]),n.p0[e])}function bh(n,t,e){const a=Pt(n,e);return a>1e-12?We(t/a*100,0,100):0}let _t=new Float64Array(0),Ft=new Float64Array(0),kt=new Float64Array(0),Ut=new Float64Array(0),Mh=0;function kh(n){n<=Mh||(Mh=n,_t=new Float64Array(n),Ft=new Float64Array(n),kt=new Float64Array(n),Ut=new Float64Array(n))}let ni=new Float64Array(0),Hr=new Float64Array(0);function an(n,t,e,a){const o=n.nz,r=nt(n.nx,e,a),i=Math.max(1,o-r);kh(i),ni.length<o&&(ni=new Float64Array(o),Hr=new Float64Array(o));for(let s=0;s<i;s++){const l=s+r,c=n.idx(e,a,l);_t[s]=n.lv.zc[l],Ft[s]=t.p0[l],Hr[l]!==Ft[s]&&(Hr[l]=Ft[s],ni[l]=Xt(Ft[s])),kt[s]=t.theta[c]*ni[l],Ut[s]=Math.max(0,t.qv[c])}return i}function qh(n){return Ua(_t,Ft,kt,Ut,n,0,kt[0],Ut[0])}function zh(n){const t=wh(Ft,kt,Ut,n);return Ua(_t,Ft,kt,Ut,n,0,t.t,t.qv)}function Xr(n){const t=gh(Ft,kt,Ut,n);return Ua(_t,Ft,kt,Ut,n,t,kt[t],Ut[t])}function Xa(n,t,e,a){const o=e==="surface"?qh:e==="mixed"?zh:Xr;for(let r=0;r<n.ny;r++)for(let i=0;i<n.nx;i++)a(o(an(n,t,i,r)),i,r)}function Mp(n,t,e,a){const o=an(n,t,e,a);return{mucape:Xr(o).cape,dcape:$r(_t,Ft,kt,Ut,o)}}function Jr(n,t){const e=We(t,0,100);return n*Math.atan(.151977*Math.sqrt(e+8.313659))+Math.atan(n+e)-Math.atan(e-1.676331)+.00391838*Math.pow(e,1.5)*Math.atan(.023101*e)-4.686035}const Ah=1e-5;function Ja(n,t,e,a){for(let o=t.nz-1;o>=0;o--){const r=t.idx(e,a,o);if(n.qc[r]+n.qi[r]+n.qs[r]>Ah)return o}return-1}function Yr(n,t,e,a){for(let o=nt(t.nx,e,a);o<t.nz;o++){const r=t.idx(e,a,o);if(n.qc[r]+n.qi[r]>Ah)return o}return-1}function kp(n,t,e,a,o){const{nx:r,ny:i,dx:s,dy:l}=n,c=Math.min(r-1,e+1),h=Math.max(0,e-1),u=Math.min(i-1,a+1),d=Math.max(0,a-1),p=(n.uCenter(t.u,c,a,o)-n.uCenter(t.u,h,a,o))/Math.max(.001,(c-h)*s),f=(n.vCenter(t.v,e,u,o)-n.vCenter(t.v,e,d,o))/Math.max(.001,(u-d)*l);return(p+f)*1e4}function qp(n,t,e,a,o){let r=0;for(let i=nt(n.nx,e,a);i<n.nz;i++)r+=t.rho0[i]*Math.max(0,o(n.idx(e,a,i)))*n.lv.h[i]*1e3;return r}function zp(n,t,e){Xa(n,t,"surface",(a,o,r)=>{mt(a.index500,-10,10,rt.unstable,e,ht(o,r,n.nx,n.ny))})}function Ap(n,t,e){const{nx:a,ny:o}=n,r=Ha(t,85e3);for(let i=0;i<o;i++)for(let s=0;s<a;s++){const l=an(n,t,s,i),c=Math.max(0,r-nt(a,s,i)),h=Ua(_t,Ft,kt,Ut,l,c,kt[c],Ut[c]);mt(h.index500,-8,8,rt.unstable,e,ht(s,i,a,o))}}function Tn(n,t,e,a,o){const r=Wa(t,o);return{t:$a(r,i=>de(t,n.idx(e,a,i),i))-273.15,td:$a(r,i=>bp(t,n.idx(e,a,i),i))-273.15}}function Sp(n,t,e){const{nx:a,ny:o}=n;for(let r=0;r<o;r++)for(let i=0;i<a;i++){const s=Tn(n,t,i,r,85e3),l=Tn(n,t,i,r,7e4),c=Tn(n,t,i,r,5e4),h=s.t-c.t+s.td-(l.t-l.td);mt(h,0,50,rt.scalar,e,ht(i,r,a,o))}}function Cp(n,t,e){const{nx:a,ny:o}=n;for(let r=0;r<o;r++)for(let i=0;i<a;i++){const s=Tn(n,t,i,r,85e3),l=Tn(n,t,i,r,5e4);mt(s.t+s.td-2*l.t,40,70,rt.scalar,e,ht(i,r,a,o))}}function jp(n,t,e){const{nx:a,ny:o}=n,r=Wa(t,7e4),i=Wa(t,5e4),s=(n.lv.heightAt(i.k+i.up)-n.lv.heightAt(r.k+r.up))/1e3;for(let l=0;l<o;l++)for(let c=0;c<a;c++){const h=Tn(n,t,c,l,7e4).t-Tn(n,t,c,l,5e4).t;mt(h/Math.max(s,.1),3,10,rt.scalar,e,ht(c,l,a,o))}}function Tp(n,t,e){const{nx:a,ny:o,nz:r,lv:i}=n;for(let s=0;s<o;s++)for(let l=0;l<a;l++){const c=nt(a,l,s),h=Math.min(r-1,c+Math.max(1,Math.round(i.climb(c,3e3)))),u=de(t,n.idx(l,s,c),c)-de(t,n.idx(l,s,h),h);mt(u*1e3/Math.max(1,i.zc[h]-i.zc[c]),3,10,rt.scalar,e,ht(l,s,a,o))}}function Pp(n,t,e){const{nx:a,ny:o,nz:r}=n;for(let i=0;i<o;i++)for(let s=0;s<a;s++){let l=0;const c=nt(a,s,i);let h=Jr(de(t,n.idx(s,i,c),c)-273.15,ei(t,n.idx(s,i,c),c));for(let u=c+1;u<r;u++){const d=n.idx(s,i,u),p=Jr(de(t,d,u)-273.15,ei(t,d,u));if(h>0&&p<=0){const f=(h-0)/Math.max(1e-6,h-p);l=n.lv.heightAt(u-1+f);break}h=p}mt(l,0,5e3,rt.height,e,ht(s,i,a,o))}}function Fp(n,t,e){const{nx:a,ny:o}=n;for(let r=0;r<o;r++)for(let i=0;i<a;i++){const s=an(n,t,i,r),{qv:l}=wh(Ft,kt,Ut,s);let c=kt[0],h=Pt(kt[0],Ft[0])-l;for(let u=1;u<s&&h>0;u++){const d=Pt(kt[u],Ft[u])-l;if(d<=0){const p=h/(h-d),f=kt[u-1]+(kt[u]-kt[u-1])*p,y=Ft[u-1]+(Ft[u]-Ft[u-1])*p;c=f*Math.pow(Ft[0]/y,le/ot)}h=d}mt(c-273.15,-30,45,rt.temp,e,ht(i,r,a,o))}}function Ep(n,t,e){const{nx:a,ny:o}=n;for(let r=0;r<o;r++)for(let i=0;i<a;i++){const s=an(n,t,i,r),l=$r(_t,Ft,kt,Ut,s);mt(l,0,2e3,rt.scalar,e,ht(i,r,a,o))}}function _p(n,t,e){Xa(n,t,"surface",(a,o,r)=>{const i=Yn(n,t,o,r,nt(n.nx,o,r),6e3);mt(a.cape*i,0,3e5,rt.scalar,e,ht(o,r,n.nx,n.ny))})}function Rp(n,t,e){const{nx:a,ny:o}=n,r=we(n,t);for(let i=0;i<o;i++)for(let s=0;s<a;s++){const{T:l,qv:c,p:h}=r(s,i);mt(l-Vr(c,h),0,30,rt.dry,e,ht(s,i,a,o))}}function Bp(n,t,e){const{nx:a,ny:o}=n,r=we(n,t);for(let i=0;i<o;i++)for(let s=0;s<a;s++){const{qv:l}=r(s,i);mt(l/(1+l)*1e3,0,25,rt.moist,e,ht(s,i,a,o))}}function Lp(n,t,e){const{nx:a,ny:o}=n,r=we(n,t);for(let i=0;i<o;i++)for(let s=0;s<a;s++)mt(r(s,i).qv*1e3,0,25,rt.moist,e,ht(s,i,a,o))}function Ip(n,t,e){const{nx:a,ny:o,nz:r}=n;for(let i=0;i<o;i++)for(let s=0;s<a;s++){const l=Math.min(r-1,nt(a,s,i)),c=Math.max(0,t.qv[n.idx(s,i,l)]),h=Math.hypot(n.uCenter(t.u,s,i,l),n.vCenter(t.v,s,i,l));mt(c*h*1e3,0,400,rt.scalar,e,ht(s,i,a,o))}}function Dp(n,t,e){const{nx:a,ny:o,nz:r}=n,i=Ha(t,7e4),s=Ha(t,5e4),l=Math.min(i,s),c=Math.max(i,s);for(let h=0;h<o;h++)for(let u=0;u<a;u++){let d=0,p=0;for(let y=l;y<=c&&y<r;y++)d+=ei(t,n.idx(u,h,y),y),p++;const f=100-(p>0?d/p:100);mt(f,0,100,rt.intrusion,e,ht(u,h,a,o))}}function Op(n,t,e){const{nx:a,ny:o,nz:r,lv:i}=n;for(let s=0;s<o;s++)for(let l=0;l<a;l++){const c=Math.min(r-1,nt(a,l,s)),h=Math.min(r-1,c+Math.max(1,Math.round(i.climb(c,1e3))));let u=0,d=0;for(let p=c;p<=h;p++)u+=ei(t,n.idx(l,s,p),p)*i.h[p],d+=i.h[p];mt(d>0?u/d:0,0,100,rt.humid,e,ht(l,s,a,o))}}function Np(n,t,e){const{nx:a,ny:o}=n,r=we(n,t);for(let i=0;i<o;i++)for(let s=0;s<a;s++){const{T:l,qv:c,p:h}=r(s,i),u=l-273.15;mt(Jr(u,bh(l,c,h)),-30,45,rt.temp,e,ht(s,i,a,o))}}function Gp(n,t,e){const{nx:a,ny:o}=n,r=we(n,t);for(let i=0;i<o;i++)for(let s=0;s<a;s++){const{T:l,qv:c,p:h}=r(s,i),u=Math.max(0,Pt(l,h)-c);mt(u*1e3,0,20,rt.dry,e,ht(s,i,a,o))}}function Up(n,t,e){const{nx:a,ny:o,nz:r}=n;for(let i=0;i<o;i++)for(let s=0;s<a;s++){let l=0;for(let c=0;c<r;c++){const h=Math.max(0,t.qi[n.idx(s,i,c)]);h>l&&(l=h)}mt(l*1e3,0,3,rt.ice,e,ht(s,i,a,o))}}function Wp(n,t,e){const{nx:a,ny:o}=n;for(let r=0;r<o;r++)for(let i=0;i<a;i++)mt(qp(n,t,i,r,s=>t.qi[s]+t.qs[s]),0,3e3,rt.ice,e,ht(i,r,a,o))}function $p(n,t,e){const{nx:a,ny:o}=n;for(let r=0;r<o;r++)for(let i=0;i<a;i++){const s=Ja(t,n,i,r);s<0?vp(e,ht(i,r,a,o)):gp(de(t,n.idx(i,r,s),s)-273.15,e,ht(i,r,a,o))}}function Vp(n,t,e){const{nx:a,ny:o}=n;for(let r=0;r<o;r++)for(let i=0;i<a;i++){const s=Ja(t,n,i,r),l=Yr(t,n,i,r),c=s>=0&&l>=0?n.lv.zc[s]-n.lv.zc[l]:0;mt(c,0,15e3,rt.height,e,ht(i,r,a,o))}}function Hp(n,t,e){const{nx:a,ny:o,nz:r,lv:i}=n;kh(r);for(let l=0;l<r;l++)_t[l]=i.zc[l],Ft[l]=t.p0[l],kt[l]=yt(t.theta0[l],t.p0[l]),Ut[l]=t.qv0[l];const{el:s}=Xr(r);for(let l=0;l<o;l++)for(let c=0;c<a;c++){const h=i.zf[Ja(t,n,c,l)+1];mt(s>0?Math.max(0,h-s):0,0,3e3,rt.scalar,e,ht(c,l,a,o))}}function Xp(n,t,e){const{nx:a,ny:o}=n;for(let r=0;r<o;r++)for(let i=0;i<a;i++){const s=Ja(t,n,i,r),l=s>=0?kp(n,t,i,r,s):0;Va(l,100,e,ht(i,r,a,o))}}function Jp(n,t,e){const{nx:a,ny:o,nz:r}=n;for(let i=0;i<o;i++)for(let s=0;s<a;s++){let l=0;for(let c=0;c<r;c++){const h=n.wCenter(t.w,s,i,c);h<l&&(l=h)}mt(-l,0,30,rt.wind,e,ht(s,i,a,o))}}function Yp(n,t,e){const{nx:a,ny:o}=n,r=Ha(t,7e4);for(let i=0;i<o;i++)for(let s=0;s<a;s++){const l=n.wCenter(t.w,s,i,r);Va(-t.rho0[r]*Nt*l,50,e,ht(s,i,a,o))}}function Kp(n,t,e){const{nx:a,ny:o}=n;for(let r=0;r<o;r++)for(let i=0;i<a;i++){const s=Yn(n,t,i,r,nt(a,i,r),8e3);mt(s,0,50,rt.wind,e,ht(i,r,a,o))}}function Sh(n,t,e,a){const{nx:o,ny:r}=n,i=Ga(n,t);for(let s=0;s<r;s++)for(let l=0;l<o;l++){const c=Ur(n,t,l,s,nt(o,l,s),a,i);Va(c,a<2e3?300:600,e,ht(l,s,o,r))}}function Qp(n,t,e){const{nx:a,ny:o}=n,r=Ga(n,t);for(let i=0;i<o;i++)for(let s=0;s<a;s++){const l=nt(a,s,i),c=n.uCenter(t.u,s,i,l)-r.u,h=n.vCenter(t.v,s,i,l)-r.v;mt(Math.hypot(c,h),0,40,rt.wind,e,ht(s,i,a,o))}}function Zp(n,t,e){Xa(n,t,"mixed",(a,o,r)=>{const i=Yn(n,t,o,r,nt(n.nx,o,r),6e3),s=a.cape/Math.max(1,.5*i*i);mt(s,0,100,rt.scalar,e,ht(o,r,n.nx,n.ny))})}function Ch(n,t,e,a,o,r){const{nx:i,ny:s,nz:l,lv:c}=n;for(let h=0;h<s;h++)for(let u=0;u<i;u++){const d=nt(i,u,h),p=Math.min(l-1,d+Math.round(c.span(d,a))),f=Math.min(l-1,Math.max(p,d+Math.round(c.span(d,o))));let y=0;for(let x=p;x<=f;x++)y=Math.max(y,Math.hypot(n.uCenter(t.u,u,h,x),n.vCenter(t.v,u,h,x)));mt(y,0,r,rt.wind,e,ht(u,h,i,s))}}function jh(n,t,e,a){const{nx:o,ny:r,nz:i}=n;for(let s=0;s<r;s++)for(let l=0;l<o;l++){const c=Math.min(i-1,nt(o,l,s)),h=a==="u"?n.uCenter(t.u,l,s,c):n.vCenter(t.v,l,s,c);Va(h,30,e,ht(l,s,o,r))}}function t2(n,t,e,a){const o=Math.min(t.nz-1,nt(t.nx,e,a));for(let s=o;s<t.nz;s++){const l=t.idx(e,a,s),c=Math.max(0,n.qr[l])+Math.max(0,n.qc[l]),h=Math.max(0,n.qi[l])+Math.max(0,n.qs[l])+Math.max(0,n.qg[l])+Math.max(0,n.qh[l]);if(c+h>1e-6)return We(c/(c+h),0,1)}const r=Math.min(t.nz-1,nt(t.nx,e,a)),i=de(n,t.idx(e,a,r),r)-273.15;return i>2?1:i<0?0:We(i/2,0,1)}function Th(n,t,e,a){const{nx:o,ny:r}=n;for(let i=0;i<r;i++)for(let s=0;s<o;s++){const l=s+i*o,c=Math.max(0,t.precipRate[l]||0),h=t2(t,n,s,i),u=a?c*h:c*(1-h);mt(u,0,150,a?rt.rain:rt.ice,e,ht(s,i,o,r))}}function e2(n,t,e){const{nx:a,ny:o,nz:r,lv:i}=n;for(let s=0;s<o;s++)for(let l=0;l<a;l++){let c=0;if(!((t.precipRate[l+s*a]||0)>=.05)){const h=Yr(t,n,l,s);for(let u=nt(a,l,s);u<(h<0?r:h);u++){const d=n.idx(l,s,u);c+=t.rho0[u]*(t.qr[d]+t.qs[d]+t.qg[d]+t.qh[d])*i.h[u]*1e3}}mt(c,0,2e3,rt.rain,e,ht(l,s,a,o))}}function n2(n,t,e){const{nx:a,ny:o}=n,r=Ue(n,t);for(let i=0;i<o;i++)for(let s=0;s<a;s++){const l=s+i*a,c=Math.max(1,hh(n,t,l,r[l])/1e3);mt(uh(n,t,l,r[l])/c,0,5,rt.scalar,e,ht(s,i,a,o))}}function a2(n,t,e){const{nx:a,ny:o,nz:r}=n,i=[t.qc,t.qr,t.qi,t.qs,t.qg,t.qh],s=new Float64Array(i.length);for(let l=0;l<o;l++)for(let c=0;c<a;c++){s.fill(0);for(let u=nt(a,c,l);u<r;u++){const d=n.idx(c,l,u);i.forEach((p,f)=>s[f]+=t.rho0[u]*p[d]*n.lv.h[u])}let h=0;for(let u=0;u<s.length;u++)s[u]>(h?s[h-1]:.005)&&(h=u+1);vh(h,wp,e,ht(c,l,a,o))}}function Kr(n,t,e,a,o){const{nz:r,lv:i}=n,s=nt(n.nx,e,a);if(t.p0[s]<=o){const h=de(t,n.idx(e,a,s),s)*(1+.608*Math.max(0,t.qv[n.idx(e,a,s)])),u=le*h/Nt*Math.log(o/t.p0[s]);return i.zc[s]-u*(1+.00325*u/h)}let l=i.zc[s],c=!1;for(let h=s;h<r-1;h++){const u=t.p0[h],d=t.p0[h+1];if(u<=o)break;const p=Math.max(o,d),f=de(t,n.idx(e,a,h),h),y=de(t,n.idx(e,a,h+1),h+1),x=Math.max(0,t.qv[n.idx(e,a,h)]),w=Math.max(0,t.qv[n.idx(e,a,h+1)]),m=.5*(f*(1+.608*x)+y*(1+.608*w));if(l+=le*m/Nt*Math.log(u/Math.max(p,1)),d<=o){c=!0;break}}if(!c&&t.p0[r-1]>o){const h=de(t,n.idx(e,a,r-1),r-1);l+=le*h/Nt*Math.log(t.p0[r-1]/Math.max(o,1))}return l}function o2(n,t,e){const{nx:a,ny:o}=n;for(let r=0;r<o;r++)for(let i=0;i<a;i++)mt(Kr(n,t,i,r,5e4),4800,6e3,rt.spectral,e,ht(i,r,a,o))}function i2(n,t,e){const{nx:a,ny:o}=n;for(let r=0;r<o;r++)for(let i=0;i<a;i++){const s=Kr(n,t,i,r,5e4),l=Kr(n,t,i,r,1e5);mt(s-l,4800,6e3,rt.spectral,e,ht(i,r,a,o))}}function r2(n,t,e){const{nx:a,ny:o}=n;for(let r=0;r<o;r++)for(let i=0;i<a;i++){const s=an(n,t,i,r);let l=0;for(let c=0;c<s;c++){if(_t[c]<5e3)continue;let h=c;for(;h<s-1&&_t[h]-_t[c]<2e3;)h++;if(_t[h]-_t[c]<1500)break;if((kt[c]-kt[h])/(_t[h]-_t[c])<=.002){l=_t[c];break}}mt(l,5e3,16e3,rt.spectral,e,ht(i,r,a,o))}}function s2(n,t,e){const{nx:a,ny:o,dx:r,dy:i}=n,s=Ha(t,5e4);for(let l=0;l<o;l++)for(let c=0;c<a;c++){const h=(v,b)=>{const k=Math.max(1,Math.min(a-2,v)),M=Math.max(1,Math.min(o-2,b)),q=(n.vCenter(t.v,k+1,M,s)-n.vCenter(t.v,k-1,M,s))/Math.max(.001,2*r),z=(n.uCenter(t.u,k,M+1,s)-n.uCenter(t.u,k,M-1,s))/Math.max(.001,2*i);return q-z},u=h(Math.min(a-2,c+1),l),d=h(Math.max(1,c-1),l),p=h(c,Math.min(o-2,l+1)),f=h(c,Math.max(1,l-1)),y=(u-d)/Math.max(.001,(Math.min(a-2,c+1)-Math.max(1,c-1))*r),x=(p-f)/Math.max(.001,(Math.min(o-2,l+1)-Math.max(1,l-1))*i),w=n.uCenter(t.u,c,l,s),m=n.vCenter(t.v,c,l,s),g=-(w*y+m*x)*1e9;Va(g,2e3,e,ht(c,l,a,o))}}function l2(n,t,e){const{nx:a,ny:o,nz:r}=n;for(let i=0;i<o;i++)for(let s=0;s<a;s++){const l=Math.min(r-1,nt(a,s,i)),c=n.idx(s,i,l),h=Math.pow(t.p0[l]/Ie,le/ot),u=(t.theta0[l]-t.theta[c])*h;mt(Math.max(0,u),0,10,rt.cool,e,ht(s,i,a,o))}}function Qr(n,t,e,a,o){const{nx:r,ny:i,nz:s,dx:l,dy:c}=n,h=we(n,t);for(let u=0;u<i;u++)for(let d=0;d<r;d++){const p=Math.min(r-1,d+1),f=Math.max(0,d-1),y=Math.min(i-1,u+1),x=Math.max(0,u-1),w=(v,b)=>{if(a==="p"){const z=Math.min(s-1,nt(r,v,b));return t.p[n.idx(v,b,z)]*t.rho0[z]/100}const{T:k,qv:M,p:q}=h(v,b);return a==="t"?k:Vr(M,q)},m=(w(p,u)-w(f,u))/Math.max(.001,(p-f)*l/1e3),g=(w(d,y)-w(d,x))/Math.max(.001,(y-x)*c/1e3);mt(Math.hypot(m,g),0,o,rt.scalar,e,ht(d,u,r,i))}}function Ph(n,t,e,a,o){const r=nt(n.nx,e,a),i=yh();return{srh01:i*Ur(n,t,e,a,r,1e3,o),srh03:i*Ur(n,t,e,a,r,3e3,o),shear06:Yn(n,t,e,a,r,6e3)}}function Fh(n,t){let e=1;for(;e<n-1&&Ft[e]>t;)e++;if(n<2)return{t:kt[0],z:_t[0]};const a=We(Math.log(Ft[e-1]/t)/Math.log(Ft[e-1]/Ft[e]),0,1);return{t:kt[e-1]+(kt[e]-kt[e-1])*a,z:_t[e-1]+(_t[e]-_t[e-1])*a}}function c2(n){return n<10?0:Math.min(1.5,n/20)}function h2(n){return n<12.5?0:Math.min(1.5,n/20)}function Eh(n,t){const e=qh(n),a=zh(n),o=gh(Ft,kt,Ut,n),r=Ua(_t,Ft,kt,Ut,n,o,kt[o],Ut[o]),i=Fh(n,7e4),s=Fh(n,5e4),l=(i.t-s.t)*1e3/Math.max(100,s.z-i.z);let c=1;for(;c<n-1&&_t[c]-_t[0]<3e3;)c++;const h=(kt[0]-kt[c])*1e3/Math.max(100,_t[c]-_t[0]),u=s.t-273.15,d=$r(_t,Ft,kt,Ut,n),p=Math.max(0,t.srh03),f=Math.max(0,t.srh01),y=r.cape/1e3*(p/50)*c2(t.shear06),x=a.cape/1500*(f/150)*h2(t.shear06)*We((2e3-a.lcl)/1e3,0,1)*We((200-a.cin)/150,0,1),w=e.cape*p/16e4;let m=0;if(r.cape>=1300){const b=Math.min(13.6,Ut[o]*1e3),k=Math.max(5.8,l),M=Math.min(-5.5,u),q=We(t.shear06,7,27);m=r.cape*b*k*Math.max(0,-M)*q/44e6}const g=d<100||h<=6.5?0:d/1e3*((h-6.5)/2),v=b=>Number.isFinite(b)?b:0;return{sbcape:v(e.cape),sbcin:v(e.cin),sblcl:v(e.lcl),scp:v(y),stp:v(x),ehi:v(w),ship:v(m),mburst:v(g)}}function u2(n,t,e,a){const o=an(n,t,e,a);return Eh(o,Ph(n,t,e,a,Ga(n,t)))}const d2={scp:20,stp:10,ehi:10,ship:5,mburst:5};function f2(n,t,e,a){const{nx:o,ny:r}=n,i=Ga(n,t),s=d2[a];for(let l=0;l<r;l++)for(let c=0;c<o;c++){const h=an(n,t,c,l),u=Eh(h,Ph(n,t,c,l,i))[a];mt(u,0,s,rt.scalar,e,ht(c,l,o,r))}}function m2(n,t,e,a){switch(n){case"li":zp(t,e,a);break;case"showalter":Ap(t,e,a);break;case"kindex":Sp(t,e,a);break;case"totaltotals":Cp(t,e,a);break;case"lapse700500":jp(t,e,a);break;case"lapse03":Tp(t,e,a);break;case"wbz":Pp(t,e,a);break;case"convtemp":Fp(t,e,a);break;case"dcape":Ep(t,e,a);break;case"capeshear":_p(t,e,a);break;case"scp":case"stp":case"ehi":case"ship":case"mburst":f2(t,e,a,n);break;case"dptdep":Rp(t,e,a);break;case"qsfc":Bp(t,e,a);break;case"mixratio":Lp(t,e,a);break;case"mflux":Ip(t,e,a);break;case"dryint":Dp(t,e,a);break;case"blrh":Op(t,e,a);break;case"wetbulb":Np(t,e,a);break;case"evappot":Gp(t,e,a);break;case"cice":Up(t,e,a);break;case"iwp":Wp(t,e,a);break;case"cttemp":$p(t,e,a);break;case"cdepth":Vp(t,e,a);break;case"overshoot":Hp(t,e,a);break;case"ctdiv":Xp(t,e,a);break;case"downdraft":Jp(t,e,a);break;case"omega":Yp(t,e,a);break;case"shear08":Kp(t,e,a);break;case"srh01":Sh(t,e,a,1e3);break;case"srh03":Sh(t,e,a,3e3);break;case"srw":Qp(t,e,a);break;case"brn":Zp(t,e,a);break;case"llj":Ch(t,e,a,0,3e3,40);break;case"ulj":Ch(t,e,a,8e3,12e3,80);break;case"ucomp":jh(t,e,a,"u");break;case"vcomp":jh(t,e,a,"v");break;case"virga":e2(t,e,a);break;case"vildensity":n2(t,e,a);break;case"hydrometeor":a2(t,e,a);break;case"rainrate":Th(t,e,a,!0);break;case"snowrate":Th(t,e,a,!1);break;case"z500":o2(t,e,a);break;case"thickness":i2(t,e,a);break;case"tropopause":r2(t,e,a);break;case"vortadv":s2(t,e,a);break;case"coldpool":l2(t,e,a);break;case"pgrad":Qr(t,e,a,"p",5);break;case"tgrad":Qr(t,e,a,"t",10);break;case"tdgrad":Qr(t,e,a,"td",10);break}}const p2=72921e-9,Ya=.12,ai=3,Zr=.08;function oi(n,t=1){return 2*p2*Math.sin(n*Math.PI/180)*t}function ts(n,t,e,a,o){const r=Gt(),i=r.enabled!==!1&&Number.isFinite(r.latitudeDeg)?r.latitudeDeg:a,s=oi(i,ct().coriolisScale);if(Math.abs(s)<1e-8||e<=0)return;const{nx:l,ny:c,nz:h}=n;ya(t);const u=t.uBal,d=t.vBal,p=Math.cos(s*e),f=-Math.sin(s*e),{u:y,v:x}=t,w=l+1;for(let m=0;m<h;m++){for(let g=0;g<c;g++){const v=w*(g+c*m),b=l*(g+(c+1)*m),k=b+l;for(let M=0;M<=l;M++){const q=M<l?M:n.nearI(M),z=M>0?M-1:n.nearI(-1);if(o&&(m<o[z+g*l]||m<o[q+g*l]))continue;const A=.25*(x[b+q]-d[b+q]+(x[k+q]-d[k+q])+(x[b+z]-d[b+z])+(x[k+z]-d[k+z])),C=y[v+M]-u[v+M];y[v+M]=u[v+M]+p*C-f*A}}for(let g=0;g<=c;g++){const v=n.nearJ(g),b=n.nearJ(g-1),k=l*(g+(c+1)*m),M=w*(v+c*m),q=w*(b+c*m);for(let z=0;z<l;z++){if(o&&(m<o[z+b*l]||m<o[z+v*l]))continue;const A=M+z,C=q+z,S=.25*(y[A]-u[A]+(y[A+1]-u[A+1])+(y[C]-u[C])+(y[C+1]-u[C+1])),T=x[k+z]-d[k+z];x[k+z]=d[k+z]+f*S+p*T}}}}let Ka=new Float32Array(0),ii=new Float32Array(0),Qa=new Float32Array(0),Za=new Float32Array(0);function y2(n,t,e,a){if(e<=0||!zt().enableBuoyancy&&ct().viscosityScale<=0)return;const{nx:o,ny:r,nz:i,dx:s,dy:l,dz:c,lv:h}=n,u=ct(),d=Math.max(.05,u.horizMixing)*Math.max(.05,u.viscosityScale),p=Math.max(.05,u.vertMixing)*Math.max(.05,u.viscosityScale),f=Math.cbrt(s*l*c),y=Ya*Ya*f*f*d,x=Ya*Ya*f*f*p,w=Zr*Math.min(s,l)*Math.min(s,l)/Math.max(e,.001),m=o*r;Ka.length!==m&&(Ka=new Float32Array(m),ii=new Float32Array(m));const{theta:g,qv:v,u:b,v:k,w:M}=t,q=s*s,z=l*l;for(let C=0;C<i;C++){const S=C*m,T=h.h[C],j=Math.min(1,T/c)**2,E=h.hw[C+1],F=h.hw[C],_=C<i-1?m:0,B=C>0?m:0;for(let R=0;R<r;R++){const L=R*o,O=S+n.nearJ(R-1)*o,N=S+n.nearJ(R+1)*o,U=(o+1)*(R+r*C),I=o*(R+(r+1)*C);for(let D=0;D<o;D++){const G=L+D,J=S+G,Y=g[J],W=v[J];if(a&&C<a[G]){Ka[G]=Y,ii[G]=W;continue}const X=D>0?J-1:S+L+n.nearI(-1),$=D<o-1?J+1:S+L+n.nearI(o),it=(b[U+D+1]-b[U+D])/s,Mt=(k[I+o+D]-k[I+D])/l,et=(M[J+m]-M[J])/T,lt=Math.sqrt(2*(it*it+Mt*Mt+et*et)+1e-12),xt=Math.min(w,y*lt)/ai,St=Math.min(w,x*lt)/ai*j,Ct=xt/q,It=xt/z,ft=St/T,pe=Ct*(g[$]-2*Y+g[X]),V=It*(g[N+D]-2*Y+g[O+D]),at=ft*((g[J+_]-Y)/E-(Y-g[J-B])/F);Ka[G]=Y+(pe+V+at)*e;const vt=Ct*(v[$]-2*W+v[X]),wt=It*(v[N+D]-2*W+v[O+D]),se=ft*((v[J+_]-W)/E-(W-v[J-B])/F);ii[G]=Math.max(0,W+(vt+wt+se)*e)}}g.set(Ka,S),v.set(ii,S)}const A=Math.min(w,y*.02);(Qa.length!==b.length||Za.length!==k.length)&&(Qa=new Float32Array(b.length),Za=new Float32Array(k.length)),Qa.set(b),Za.set(k);for(let C=0;C<i;C++){for(let S=0;S<r;S++){const T=(o+1)*(S+r*C),j=(o+1)*(n.nearJ(S-1)+r*C),E=(o+1)*(n.nearJ(S+1)+r*C);for(let F=n.wrap?0:1;F<o;F++){const _=F>0?F-1:n.nearI(-1);if(a&&(C<a[F+S*o]||C<a[_+S*o]))continue;const B=b[T+F],R=(b[T+F+1]-2*B+b[T+_])/q+(b[E+F]-2*B+b[j+F])/z;Qa[T+F]=B+A*R*e}}for(let S=n.wrap?0:1;S<r;S++){const T=n.nearJ(S-1),j=o*(S+(r+1)*C),E=o*(T+(r+1)*C);for(let F=0;F<o;F++){if(a&&(C<a[F+S*o]||C<a[F+T*o]))continue;const _=k[j+F],B=j+(F>0?F-1:n.nearI(-1)),R=j+(F<o-1?F+1:n.nearI(o)),L=(k[R]-2*_+k[B])/q+(k[j+o+F]-2*_+k[E+F])/z;Za[j+F]=_+A*L*e}}}t.u.set(Qa),t.v.set(Za),kn(n,t.u,t.v)}function _h(n,t,e,a){return(n+(a-1-t)*e)*4}function Rh(n,t,e,a){let o=0;for(;o<t.length-1&&n>t[o+1][0];)o++;const r=t[o],i=t[Math.min(t.length-1,o+1)],s=r[0]===i[0]?0:(n-r[0])/Math.max(1e-6,i[0]-r[0]);e[a]=r[1]+(i[1]-r[1])*s|0,e[a+1]=r[2]+(i[2]-r[2])*s|0,e[a+2]=r[3]+(i[3]-r[3])*s|0,e[a+3]=255}function Bh(n,t,e,a,o,r){if(!(n>t)&&n!==t){o[r]=Le[0],o[r+1]=Le[1],o[r+2]=Le[2],o[r+3]=255;return}const i=Math.max(0,Math.min(1,(n-t)/Math.max(1e-6,e-t)));Rh(i,a,o,r)}function x2(n,t,e,a){const o=.5+.5*Math.max(-1,Math.min(1,n/Math.max(1e-6,t)));Rh(o,rt.diverging,e,a)}function es(n,t,e,a,o){const{nx:r,ny:i,nz:s}=n,l=r*i,{max:c}=Pn.charge,h=rt[Pn[o==="abs"?"charge":o==="pos"?"chargepos":"chargeneg"].legend];for(let u=0;u<i;u++)for(let d=0;d<r;d++){const p=d+u*r;let f=0;if(o==="abs")f=e[p]??0;else{const y=o==="pos"?1:-1;for(let x=0;x<s;x++)f=Math.max(f,y*t[p+x*l])}Bh(f,0,c,h,a,_h(d,u,r,i))}}function ns(n){return n in Pn}function as(n,t,e,a,o={}){const{nx:r,ny:i}=t,{min:s,max:l,legend:c}=Pn[n],h=v2(n,t,e,o);for(let u=0;u<i;u++)for(let d=0;d<r;d++){const p=_h(d,u,r,i);c==="diverging"?x2(h[d+u*r],l,a,p):Bh(h[d+u*r],s,l,rt[c],a,p)}}const ri=3600,os=1e3,Qn=1e3,is=n=>Math.min(1,Math.max(0,n));function to(n,t,e,a,o){const{dx:r,dy:i}=n,s=(h,u,d)=>o(n.idx(n.nearI(t+u*h),n.nearJ(e+d*h),a),a),l=n.wrap||t>0&&t<n.nx-1?2:1,c=n.wrap||e>0&&e<n.ny-1?2:1;return{x:(s(1,1,0)-s(-1,1,0))/(l*r),y:(s(1,0,1)-s(-1,0,1))/(c*i)}}function si(n,t,e,a,o){const{nx:r,ny:i,dx:s,dy:l}=n,c=n.nearI(e-1),h=n.nearI(e+1),u=n.nearJ(a-1),d=n.nearJ(a+1),p=n.wrap||e>0&&e<r-1?2:1,f=n.wrap||a>0&&a<i-1?2:1;return{ux:(t.u[n.uIdx(e+1,a,o)]-t.u[n.uIdx(e,a,o)])/s,vy:(t.v[n.vIdx(e,a+1,o)]-t.v[n.vIdx(e,a,o)])/l,uy:(n.uCenter(t.u,e,d,o)-n.uCenter(t.u,e,u,o))/(f*l),vx:(n.vCenter(t.v,h,a,o)-n.vCenter(t.v,c,a,o))/(p*s)}}function w2(n,t){let e=0;for(let a=1;a<n.p0.length;a++)Math.abs(n.p0[a]-t)<Math.abs(n.p0[e]-t)&&(e=a);return e}function rs(n,t,e){const{nx:a,ny:o}=t,r=(i,s,l,c,h)=>{const u=new Float32Array(i.length),d=Math.min(e,Math.floor((s-1)/2));for(let p=0;p<l;p++){const f=p*h;let y=0,x=0;const w=(m,g)=>{!t.wrap&&(m<0||m>=s)||(y+=g*i[f+(m+s)%s*c],x+=g)};for(let m=-d;m<d;m++)w(m,1);for(let m=0;m<s;m++)w(m+d,1),u[f+m*c]=y/x,w(m-d,-1)}return u};return r(r(n,a,o,1,a),o,a,a,1)}function g2(n,t){const{nx:e,ny:a,dx:o,dy:r}=t,i=new Int32Array(e*a).fill(-1),s=new Float32Array(e*a).fill(1/0);for(let c=0;c<s.length;c++)n(c)&&(i[c]=c,s[c]=0);const l=(c,h,u,d)=>{if(u<0||u>=e||d<0||d>=a)return;const p=i[u+d*e];if(p<0)return;const f=Math.hypot((c-p%e)*o,(h-Math.floor(p/e))*r),y=c+h*e;f<s[y]&&(s[y]=f,i[y]=p)};for(let c=0;c<a;c++){for(let h=0;h<e;h++)l(h,c,h-1,c),l(h,c,h,c-1),l(h,c,h-1,c-1),l(h,c,h+1,c-1);for(let h=e-1;h>=0;h--)l(h,c,h+1,c)}for(let c=a-1;c>=0;c--){for(let h=e-1;h>=0;h--)l(h,c,h+1,c),l(h,c,h,c+1),l(h,c,h-1,c+1),l(h,c,h+1,c+1);for(let h=0;h<e;h++)l(h,c,h-1,c)}return s}function v2(n,t,e,a={}){const{nx:o,ny:r,nz:i,dx:s,dy:l,lv:c}=t,h=o*r,u=new Float32Array(h),d=b=>{for(let k=0;k<r;k++)for(let M=0;M<o;M++){const q=nt(o,M,k),z=M+k*o;u[z]=b(M,k,q,z+q*h,z)}return u},p=(b,k)=>Math.min(i-1,b+Math.max(1,Math.round(c.climb(b,k)))),f=(b,k)=>yt(e.theta[b],e.p0[k]),y=b=>e.theta[b]*(1+.608*e.qv[b]),x=(b,k,M)=>Math.hypot(t.uCenter(e.u,b,k,M),t.vCenter(e.v,b,k,M)),w=b=>e.qr[b]+e.qs[b]+e.qg[b]+e.qh[b],m=(b,k,M)=>Nt/y(b)*(y(b+(M-k)*h)-y(b))/Math.max(1,c.zc[M]-c.zc[k]),g=()=>{const b=Ue(t,e),k=new Float32Array(h);for(let M=0;M<r;M++)for(let q=0;q<o;q++){const z=q+M*o,A=p(nt(o,q,M),1e3);k[z]=Na(e,z+A*h,A,b[z])}return k};switch(n){case"theta":return d((b,k,M,q)=>e.theta[q]);case"tv":return d((b,k,M,q)=>f(q,M)*(1+.608*e.qv[q])-273.15);case"density":return d((b,k,M,q)=>e.p0[M]/(le*f(q,M)*(1+.608*e.qv[q])));case"n2":return d((b,k,M,q)=>1e4*m(q,M,p(M,1)));case"staticstab":return d((b,k,M,q)=>1e4*m(q,M,p(M,3e3)));case"tempadv":return d((b,k,M)=>{const q=to(t,b,k,M,f);return-(t.uCenter(e.u,b,k,M)*q.x+t.vCenter(e.v,b,k,M)*q.y)*ri});case"absvort":{const b=oi(Gt().latitudeDeg);return d((k,M,q)=>{const z=si(t,e,k,M,q);return(z.vx-z.uy+b)*1e5})}case"pv":{const b=oi(Gt().latitudeDeg),k=Math.min(i-2,Math.max(1,w2(e,5e4)));return d((M,q,z,A,C)=>{const S=Math.min(i-2,Math.max(k,z+1)),T=si(t,e,M,q,S),j=(e.theta[C+(S+1)*h]-e.theta[C+(S-1)*h])/(c.zc[S+1]-c.zc[S-1]);return(T.vx-T.uy+b)*j/e.rho0[S]*1e6})}case"horyort":return d((b,k,M)=>{const q=p(M,500);return Math.hypot(t.uCenter(e.u,b,k,q)-t.uCenter(e.u,b,k,M),t.vCenter(e.v,b,k,q)-t.vCenter(e.v,b,k,M))/Math.max(1,c.zc[q]-c.zc[M])*1e3});case"stormmot":case"bunkers":{const b=Ga(t,e);return u.fill(Math.hypot(b.u,b.v))}case"dryline":return d((b,k,M)=>{const q=to(t,b,k,M,z=>e.qv[z]);return Math.hypot(q.x,q.y)*Qn*os});case"boundary":case"gustfront":return d((b,k,M,q)=>{const z=to(t,b,k,M,y),A=Math.hypot(z.x,z.y)*os;if(n==="boundary")return A;const C=si(t,e,b,k,M);return e.theta0[M]*(1+.608*e.qv0[M])-y(q)>.5&&C.ux+C.vy<0?A:0});case"outflow":return d((b,k,M,q)=>{let z=0;for(let A=M;A<i;A++){const C=q+(A-M)*h,S=e.theta0[A]*(1+.608*e.qv0[A]),T=Nt*(S-y(C))/S;if(T<.015)break;z+=T*c.h[A]}return Math.sqrt(2*z)});case"frontogen":return d((b,k,M)=>{const q=to(t,b,k,M,S=>e.theta[S]),z=Math.hypot(q.x,q.y);if(z<1e-7)return 0;const A=si(t,e,b,k,M);return-(q.x*q.x*A.ux+q.y*q.y*A.vy+q.x*q.y*(A.vx+A.uy))/z*os*ri});case"seabreeze":{const b=Li(t);if(!b)return u;const k=Math.max(1,Math.round(8e3/Math.min(s,l))),M=rs(b,t,k);return d((q,z,A)=>{const C=to(t,q,z,0,E=>M[E]),S=Math.hypot(C.x,C.y),T=is(S*2*k*Math.min(s,l)*2);if(T<.05)return 0;const j=-(t.uCenter(e.u,q,z,A)*C.x+t.vCenter(e.v,q,z,A)*C.y)/S;return Math.max(0,j)*T})}case"cipot":return Xa(t,e,"mixed",(b,k,M)=>{u[k+M*o]=10*is(b.cape/1500)*Math.exp(-b.cin/50)}),u;case"optdepth":return Zo(t,e).depth;case"solarinc":{const b=a.sunFrac??.6,{depth:k}=Zo(t,e);return d((M,q,z,A,C)=>{const S=typeof b=="number"?b:b(C);return S<=.01?0:1098*S*Math.exp(-.057/S)*(1-mh(k[C]))})}case"olr":{const b=ph(t,e);return d((k,M,q,z,A)=>{const C=b[A]+273.15;return 567e-10*(C*(1.228-.001106*C))**4})}case"energybal":return d((b,k,M,q,z)=>{var A;return((A=e.shf)==null?void 0:A[z])??0});case"et":return d((b,k,M,q,z)=>{var A;return((A=e.lhf)==null?void 0:A[z])??0});case"evapcool":return d((b,k,M,q)=>Math.max(0,e.theta0[M]-e.theta[q])*is(w(q)*e.rho0[M]*Qn/.1));case"hailconc":return d((b,k,M,q,z)=>{let A=0;for(let C=M;C<i;C++)A=Math.max(A,e.rho0[C]*e.qh[z+C*h]);return A*Qn});case"hailrate":return d((b,k,M,q)=>e.rho0[M]*e.qh[q]*Wo(e.qh[q],e.rho0[M])*ri);case"anvil":return d((b,k,M,q,z)=>{let A=0;for(let C=Math.max(M,Math.round(c.faceOf(7e3)));C<i;C++)A+=e.rho0[C]*(e.qi[z+C*h]+e.qs[z+C*h])*c.h[C];return A*Qn});case"precipeff":{const b=new Float32Array(h),k=new Float32Array(h);d((A,C,S,T,j)=>{const E=p(S,1500);return b[j]=Math.max(0,e.rho0[E]*e.qv[j+E*h]*t.wCenter(e.w,A,C,E))*ri,k[j]=Math.max(0,e.precipRate[j]||0),0});const M=Math.max(1,Math.round(5e3/Math.min(s,l))),q=rs(b,t,M),z=rs(k,t,M);return d((A,C,S,T,j)=>z[j]>.1?100*Math.min(1,z[j]/Math.max(.001,q[j])):0)}case"fallspd":return d((b,k,M,q)=>{const z=e.rho0[M],A=w(q);return A<1e-6?0:(e.qr[q]*Ar(e.qr[q],z)+e.qs[q]*g0(e.qs[q],z,e.rho0[0])+e.qg[q]*kr(e.qg[q],z)+e.qh[q]*Wo(e.qh[q],z))/A});case"dropSize":return d((b,k,M,q)=>{const z=e.rho0[M]*e.qr[q];return z<1e-6?0:3.67/Math.pow(Math.PI*1e3*8e6/z,.25)*1e3});case"runoff":return d((k,M,q,z,A)=>{const S=(e.rainAccum[A]||0)-.2*63.5;return S>0?S*S/(S+63.5):0});case"gustpot":return d((b,k,M)=>{let q=0;for(let z=M;z<=p(M,1e3);z++){const A=Math.max(0,-t.wCenter(e.w,b,k,z));q=Math.max(q,Math.hypot(x(b,k,z),A))}return q});case"derecho":return d((b,k,M)=>{const{mucape:q,dcape:z}=Mp(t,e,b,k),A=p(M,6e3);let C=0,S=0;for(let j=M;j<=A;j++)C+=t.uCenter(e.u,b,k,j),S+=t.vCenter(e.v,b,k,j);const T=Math.hypot(C,S)/(A-M+1);return z/980*(q/2e3)*(Yn(t,e,b,k,M,6e3)/10.3)*(T/8.2)});case"bowecho":{const b=g();return d((k,M,q,z,A)=>{if(b[A]<35)return 0;let C=0;for(let S=q;S<=p(q,3e3);S++)C=Math.max(C,x(k,M,S));return C})}case"stormmode":{const b=Ge(t,e),k=g();return d((M,q,z,A,C)=>{let S=0,T=0;for(let j=z;j<i;j++)S=Math.max(S,e.w[C+j*h]),e.p0[j]<6e4&&(T=Math.max(T,e.qg[C+j*h]+e.qh[C+j*h]));return Math.abs(b[C])>150&&S>15?3:T>5e-4&&(S>8||k[C]>35)?2:k[C]>20?1:0})}case"lpi":return d((b,k,M,q,z)=>{let A=0,C=0;for(let S=M;S<i;S++){const T=z+S*h,j=f(T,S)-273.15;if(j>0||j<-20)continue;C++;const E=t.wCenter(e.w,b,k,S);if(E<.5)continue;const F=e.qg[T]+e.qh[T],_=L=>F+L>1e-9?Math.sqrt(F*L)/(F+L):0,B=F*(_(e.qs[T])+_(e.qi[T])),R=e.qc[T]+e.qr[T];B+R>1e-9&&(A+=2*Math.sqrt(B*R)/(B+R)*E*E)}return C>0?A/C:0});case"thundel":{const{flash:b}=a;if(!b)return u;const k=g2(q=>b[q]>.05,t),M=Pn.thundel.max*340;return d((q,z,A,C,S)=>k[S]<=M?k[S]/340:0)}case"efield":return d((b,k,M,q,z)=>{let A=0;for(let C=M;C<i;C++){const S=z+C*h;A=Math.max(A,e.rho0[C]*Math.sqrt((e.qg[S]+e.qh[S])*(e.qi[S]+e.qs[S])))}return A*Qn});case"charge":case"chargepos":case"chargeneg":return d((b,k,M,q,z)=>v(n,z,M));case"cfl":{let b=1e-9;return d((k,M,q,z,A)=>{let C=0;for(let S=q;S<i;S++){const T=Math.abs(t.uCenter(e.u,k,M,S))/s+Math.abs(t.vCenter(e.v,k,M,S))/l+Math.abs(t.wCenter(e.w,k,M,S))/c.h[S];C=Math.max(C,T)}return b=Math.max(b,C),u[A]=C,C}),u.map(k=>100*k/b)}case"masserr":return d((b,k,M,q,z)=>{let A=0;for(let C=M;C<i;C++){const S=e.rho0[C],T=C>0?.5*(S+e.rho0[C-1]):S,j=C<i-1?.5*(S+e.rho0[C+1]):S,E=(e.u[t.uIdx(b+1,k,C)]-e.u[t.uIdx(b,k,C)])/s+(e.v[t.vIdx(b,k+1,C)]-e.v[t.vIdx(b,k,C)])/l+(j*e.w[z+(C+1)*h]-T*e.w[z+C*h])/(S*c.h[C]);A=Math.max(A,Math.abs(E))}return A*1e4})}function v(b,k,M){let q=0,z=0;for(let A=M;A<i;A++){const C=k+A*h,S=e.rho0[A]*Qn*Math.sqrt((e.qg[C]+e.qh[C])*(e.qi[C]+e.qs[C]))*b2,T=f(C,A)-273.15;T<-25?q=Math.max(q,S):T<-10?z=Math.max(z,S):q=Math.max(q,.3*S)}return b==="chargepos"?q:b==="chargeneg"?z:Math.max(q,z)}}const b2=10,M2={theta:{title:"Potential temperature",units:"K",values:[280,290,300,310,320,330],legend:"spectral"},tv:{title:"Virtual temperature",units:"°C",values:[-30,-15,0,15,30,45],legend:"temp"},density:{title:"Air density",units:"kg/m³",values:[.8,.9,1,1.1,1.2,1.3],legend:"spectral"},n2:{title:"Stability near the ground (N²)",units:"10⁻⁴ s⁻²",values:[-5,0,5],legend:"diverging"},staticstab:{title:"Stability of the lowest 3 km (N²)",units:"10⁻⁴ s⁻²",values:[-3,0,3],legend:"diverging"},tempadv:{title:"Temperature advection",units:"K/h",values:[-30,-15,0,15,30],legend:"diverging"},absvort:{title:"Absolute vorticity",units:"10⁻⁵ s⁻¹",values:[-500,-250,0,250,500],legend:"diverging"},bunkers:{title:"Supercell motion (Bunkers)",units:"m/s",values:[0,10,20,30,40],legend:"wind"},charge:{title:"Storm charge",units:"nC/m³",values:[0,10,20,30,40],legend:"electric"},chargepos:{title:"Positive charge",units:"nC/m³",values:[0,10,20,30,40],legend:"positive"},chargeneg:{title:"Negative charge",units:"nC/m³",values:[0,10,20,30,40],legend:"cool"},hailconc:{title:"Hail in the air (column maximum)",units:"g/m³",values:[0,2,4,6,8,10]},anvil:{title:"Anvil ice above 7 km",units:"g/m²",values:[0,1e3,2e3,3e3],legend:"ice"},optdepth:{title:"Cloud optical depth",units:"—",values:[0,100,200,300,400],legend:"cloud"},solarinc:{title:"Sunlight at the ground",units:"W/m²",values:[0,250,500,750,1100],legend:"sun"},olr:{title:"Outgoing longwave radiation",units:"W/m²",values:[80,140,200,260,320],legend:"longwave"},gustpot:{title:"Gust potential (lowest 1 km)",units:"m/s",values:[0,10,20,30,40,50],legend:"wind"},stormmot:{title:"Expected storm speed",units:"m/s",values:[0,10,20,30,40],legend:"wind"},lpi:{title:"Lightning potential index",units:"J/kg",values:[0,50,100,200,300],legend:"electric"},cfl:{title:"Share of the time-step limit",units:"%",values:[0,25,50,75,100]},horyort:{title:"Horizontal vorticity (lowest 500 m)",units:"10⁻³ s⁻¹",values:[0,10,20,30,40]},dryline:{title:"Dryline (moisture gradient)",units:"g/kg per km",values:[0,1,2,3,4]},gustfront:{title:"Gust front",units:"K/km",values:[0,1,2,3,4,5]},cipot:{title:"Chance of new storms",units:"0–10",values:[0,2,4,6,8,10]},precipeff:{title:"Precipitation efficiency",units:"%",values:[0,25,50,75,100],legend:"rain"},fallspd:{title:"Fall speed at the ground",units:"m/s",values:[0,5,10,15,20],legend:"rain"},thundel:{title:"Wait from lightning to thunder",units:"s",values:[0,15,30,45,60],legend:"electric"},energybal:{title:"Sensible heat flux",units:"W/m²",values:[-400,-200,0,200,400],legend:"diverging"},efield:{title:"Charging zone (ice and graupel together)",units:"g/m³",values:[0,1,2,3,4],legend:"electric"},seabreeze:{title:"Sea breeze (onshore wind)",units:"m/s",values:[0,3,6,9,12],legend:"wind"},outflow:{title:"Outflow speed of the cold pool",units:"m/s",values:[0,10,20,30,40],legend:"wind"},boundary:{title:"Boundary strength",units:"K/km",values:[0,1,2,3,4,5]},hailrate:{title:"Hail falling at the ground",units:"mm/h",values:[0,25,50,75,100],legend:"rain"},evapcool:{title:"Cooling where rain falls",units:"K",values:[0,2,4,6,8,10],legend:"cool"},runoff:{title:"Runoff",units:"mm",values:[0,10,20,30,50],legend:"rain"},dropSize:{title:"Typical raindrop size",units:"mm",values:[0,1,2,3,4],legend:"rain"},derecho:{title:"Derecho composite",units:"—",values:[0,1,2,4,6,10]},bowecho:{title:"Wind inside the rain (bow echo)",units:"m/s",values:[0,10,20,30,40,50],legend:"wind"},stormmode:{title:"Storm type",units:"",values:[0,1,2,3],labels:["none","shower","thunderstorm","supercell"]},frontogen:{title:"Frontogenesis",units:"K/km per h",values:[-30,-15,0,15,30],legend:"diverging"},pv:{title:"500 hPa potential vorticity",units:"PVU",values:[-10,-5,0,5,10],legend:"diverging"},et:{title:"Latent heat flux",units:"W/m²",values:[-600,-300,0,300,600],legend:"diverging"},masserr:{title:"Mass balance error (column maximum)",units:"10⁻⁴ s⁻¹",values:[0,2,4,6,8,10]}},k2=n=>n>0?`+${n}`:n<0?`−${-n}`:"0",Pn=Object.fromEntries(Object.entries(M2).map(([n,t])=>[n,{title:t.title,units:t.units,values:t.values,ticks:t.labels??t.values.map(t.legend==="diverging"?k2:String),min:t.values[0],max:t.values[t.values.length-1],legend:t.legend??"scalar"}])),Lh=5,Ih=20,q2=Math.log(601),z2=100,A2=40;function Dh(n){return n==="vis"||n==="ir"}function ss(n,t,e){const a=t*e*4;return Dh(n)?a*Lh+Ih*4:a}const Wt={time:0,highE:0,highN:0,lowE:0,lowN:0,streakE:1,streakN:0};function S2(n,t,e,a){const o=p=>Math.min(n.nz-1,Math.max(0,Math.round(n.lv.levelOf(p)))),r=o(e+3e3),i=o(2500);let s=a-Wt.time;const l=s<0||a<=0;l&&(Wt.highE=Wt.highN=Wt.lowE=Wt.lowN=0,s=a),Wt.time=a;const c=s/1e3;Wt.highE+=t.u0[r]*c,Wt.highN+=t.v0[r]*c,Wt.lowE+=t.u0[i]*c,Wt.lowN+=t.v0[i]*c;const h=t.u0[r]-t.u0[i],u=t.v0[r]-t.v0[i],d=Math.hypot(h,u);d<1||(l||(h*Wt.streakE+u*Wt.streakN)/d<.85)&&(Wt.streakE=h/d,Wt.streakN=u/d)}function C2(n,t,e,a){var v,b,k,M,q;const{nx:o,ny:r,nz:i,lv:s}=n,l=o*r;let c=1;for(;c<i-1&&yt(t.theta0[c],t.p0[c])>248;)c++;const h=s.zf[c];S2(n,t,h,e.time);const u=[Oh(n,t,c,i),Oh(n,t,0,c)],d=new Float32Array(l);for(let z=1;z<i;z++)for(let A=0,C=z*l;A<l;A++,C++)t.w[C]>d[A]&&(d[A]=t.w[C]);const p=yt(t.theta0[0],t.p0[0])-273.15,f=Math.min(1,t.qv0[0]/Pt(p+273.15,t.p0[0])),y=.34*Nh((f-.25)/.5),x=Ii(l),w=Li(n);let m=0;for(let z=0;z<r;z++)for(let A=0;A<o;A++){const C=A+z*o,S=(A+(r-1-z)*o)*4;for(let B=0;B<2;B++){const{depth:R,top:L,base:O}=u[B],N=S+l*4*(1+B);L[C]>m&&(m=L[C]);const U=Math.round(L[C]);a[N]=U>>8,a[N+1]=U&255,a[N+2]=Math.round(O[C]/z2),a[N+3]=Math.min(255,Math.round(Math.log(1+R[C])/q2*255))}const T=Math.max(0,Math.round(((v=x.height)==null?void 0:v[C])??0)),j=((b=x.soil)==null?void 0:b[C])??0,E=((k=x.veg)==null?void 0:k[C])??0,F=S+l*12;a[F]=Zn(w?w[C]:0),a[F+1]=Zn(y+.75*j+.3*E),a[F+2]=Zn(E),a[F+3]=Zn(1-Math.exp(-Math.max(0,t.snowDepth[C]||0)/.015));const _=S+l*16;a[_]=T>>8,a[_+1]=T&255,a[_+2]=Zn(1-Math.exp(-Math.max(0,t.rainAccum[C]||0)/8)),a[_+3]=Zn(d[C]/A2)}const g=new Float32Array(Ih);g.set([e.sun.east,e.sun.north,e.sun.up,Wt.highE,Wt.highN,Wt.lowE,Wt.lowN,Wt.streakE,Wt.streakN,e.time,e.frame.east/1e3,e.frame.north/1e3,p,f,n.wrap?1:0,m,n.wrap?0:1e3/So,(((M=e.middle)==null?void 0:M.x)??0)/1e3,(((q=e.middle)==null?void 0:q.y)??0)/1e3]),a.set(new Uint8Array(g.buffer),l*4*Lh)}function Oh(n,t,e,a){const{nx:o,ny:r,lv:i}=n,s=o*r,l=new Float32Array(s),c=new Float32Array(s),h=new Float32Array(s);for(let d=e;d<a;d++){const p=t.rho0[d]*i.h[d]*1e3;for(let f=0,y=d*s;f<s;f++,y++)l[f]+=fh(t,y,p)}const u=new Float32Array(s);for(let d=a-1;d>=e;d--){const p=t.rho0[d]*i.h[d]*1e3;for(let f=0,y=d*s;f<s;f++,y++){if(l[f]<.02)continue;const x=fh(t,y,p);if(!(x>0))continue;const w=u[f]+x,m=Math.min(1,l[f]*.5);u[f]<m&&w>=m&&(c[f]=i.faceHeight(d+1-(m-u[f])/x));const g=l[f]*.95;u[f]<g&&w>=g&&(h[f]=i.faceHeight(d+1-(g-u[f])/x)),u[f]=w}}return{depth:l,top:c,base:h}}function Nh(n){return n<0?0:n>1?1:n}function Zn(n){return Math.round(Nh(n)*255)}const qt=[0,...Le];function eo(n,t){return rt[n].map(([e,a,o,r])=>[e*t,a,o,r])}function ls(n){return Math.max(0,Math.min(255,n|0)).toString(16).padStart(2,"0")}function K(n,t,e){const a=Math.max(1e-6,e-t);return`linear-gradient(90deg,${n.map(([r,i,s,l])=>{const c=Math.min(100,Math.max(0,(r-t)/a*100));return`#${ls(i)}${ls(s)}${ls(l)} ${c.toFixed(1)}%`}).join(",")})`}const Fn=[[5,29,37,60],[17.5,89,155,171],[22.5,33,186,72],[32.5,5,101,1],[37.5,251,252,0],[42.5,253,149,2],[50,253,38,0],[60,193,148,179],[70,165,2,215],[75,135,255,253],[80,173,99,64]],Gh=[[-40,20,140,90],[-30,40,190,130],[-20,90,220,180],[-10,150,230,210],[-3,120,130,130],[0,150,150,150],[3,160,120,120],[10,220,90,80],[20,220,40,50],[30,183,3,39],[40,250,176,92]],ta=[[-40,226,190,150],[-25,168,128,92],[-10,113,85,62],[-4,85,69,54],[2,103,94,77],[8,150,143,123],[12,197,193,169],[16,200,234,200],[18,140,212,140],[20,95,196,95],[22,35,142,35],[24,62,110,116],[26,96,94,148],[28,125,75,117]],Uh=[[100,105,105,105],[250,67,96,117],[500,117,148,162],[1e3,167,200,206],[1500,232,209,134],[2e3,229,160,68],[2500,226,123,18],[3e3,220,65,16],[3500,184,40,44],[4e3,148,15,73],[4500,115,8,138],[5e3,195,121,210]],li=[[0,10,16,28],[100,10,16,28],...Uh],Wh=[[-90,255,196,250],[-82,214,70,190],[-77,60,6,22],[-70,214,14,10],[-64,250,122,0],[-59,246,232,20],[-52,24,196,44],[-46,6,60,120],[-40,20,110,214],[-32,120,214,236],[-30,214,214,214],[0,118,118,118],[40,14,14,14]],$h=[[0,100,74,55],[15,77,69,58],[30,138,128,116],[45,188,177,163],[55,196,212,189],[65,146,170,148],[75,114,155,130],[85,69,123,97],[95,24,91,65],[100,0,74,47]],Vh=[[300,136,100,72],[310,105,83,63],[318,149,142,122],[326,203,199,175],[334,230,228,202],[342,200,234,200],[350,140,212,140],[358,48,174,48],[366,45,84,87],[374,83,78,136],[380,120,69,115]],Hh=[[0,150,150,150],[400,67,96,117],[800,142,174,184],[1200,232,209,134],[1600,229,160,68],[2e3,226,123,18],[2500,220,65,16],[3e3,184,40,44],[3500,115,8,138],[4e3,195,121,210]],Xh=[[0,115,107,82],[8,194,190,166],[15,165,212,165],[22,106,162,106],[30,8,78,8],[38,88,150,160],[45,45,84,87],[52,89,87,136],[58,70,62,124],[64,125,76,117],[70,233,213,192]],je=eo("wind",40),ci=eo("wind",80),Jh=[qt,[3,126,171,237],[8,143,108,210],[15,221,132,211],[25,183,3,39],[40,246,176,92],[60,250,240,100]],En=eo("height",18e3),Yh=eo("cloud",100),Kh=[qt,[.3,106,162,106],[.8,232,209,134],[1.5,226,123,18],[2.5,220,65,16],[4,148,15,73],[6,195,121,210]],Qh=[qt,[100,106,162,106],[500,232,209,134],[1200,226,123,18],[2500,220,65,16],[4e3,148,15,73],[6e3,233,213,192]],Zh=[qt,[5,106,162,106],[10,232,209,134],[20,226,123,18],[35,220,65,16],[50,148,15,73],[65,195,121,210],[80,233,213,192]],tu=[qt,[.5,165,212,165],[3,106,162,106],[10,232,209,134],[25,226,123,18],[50,220,65,16],[100,148,15,73],[150,195,121,210]],eu=[qt,[2,165,212,165],[8,106,162,106],[20,232,209,134],[40,226,123,18],[65,220,65,16],[100,148,15,73]],nu=[qt,[1,70,96,128],[4,132,164,190],[10,186,208,222],[20,224,234,240],[40,248,250,252]],au=[qt,[.5,88,104,132],[2,150,162,178],[6,196,198,204],[15,228,226,220],[40,255,250,240]],ou=[qt,[.2,106,162,106],[1,232,209,134],[2.5,226,123,18],[4.5,220,65,16],[7,148,15,73],[10,195,121,210]],iu=eo("ice",6),ru=[qt,[5,167,200,206],[12,232,209,134],[25,226,123,18],[40,220,65,16],[60,148,15,73],[80,195,121,210],[120,233,245,245]],su=[[980,44,64,150],[990,43,108,179],[1e3,128,165,210],[1010,233,245,245],[1016,248,238,162],[1024,226,123,18],[1032,220,65,16],[1040,148,15,73]],lu=[qt,[50,67,96,117],[150,167,200,206],[250,232,209,134],[350,226,123,18],[450,220,65,16],[550,148,15,73],[600,195,121,210]],cu=[[0,220,65,16],[45,226,123,18],[90,232,209,134],[135,106,162,106],[180,67,96,117],[225,143,108,210],[270,221,132,211],[315,183,3,39],[360,220,65,16]];K([[0,48,92,48],[800,140,150,90],[1800,170,140,90],[3e3,210,200,190],[4500,245,245,245]],0,4500),K([qt,[5,90,140,70],[15,220,170,60],[30,180,50,40]],0,30),K([[0,220,65,16],[90,232,209,134],[180,67,96,117],[270,143,108,210],[360,220,65,16]],0,360),K([[-5,43,108,179],[0,238,238,238],[5,220,65,16]],-5,5),K(Xe.filter(([n])=>n>=-5&&n<=35),-5,35),K([[-12,43,108,179],[0,238,238,238],[12,220,65,16]],-12,12),K([[0,120,100,70],[1,140,200,214],[2,18,72,120]],0,2),K([[0,150,100,52],[.5,90,110,130],[1,30,80,170]],0,1),K([[0,150,130,80],[.5,80,130,60],[1,20,90,36]],0,1),K([[0,20,30,40],[.15,90,110,80],[.35,220,210,180]],0,.35),K([[0,40,80,110],[.2,140,140,90],[1,40,90,30]],0,1);function Z(n,t,e,a,o,r,i,s){return{id:n,title:t,units:e,legendCss:a,ticks:s,scale:{min:o,max:r,values:i}}}({refl:K(Fn,5,80),doppler:K(Gh,-40,40),cape:K(li,0,5e3),cin:K([[0,10,16,28],[10,10,16,28],[10,105,105,105],[50,67,96,117],[100,167,200,206],[200,232,209,134],[300,220,65,16],[400,115,8,138]],0,400),tsfc:K(Xe,-30,45),td:K(ta,-40,28),wspd:K(je,0,40),psfc:Q("diverging"),ltg:K([[0,10,16,28],[.4,10,16,28],[.4,226,123,18],[5,220,65,16],[15,148,15,73],[30,233,213,192]],0,30),ir:K(Wh,-90,40),rh:K($h,0,100),thetae:K(Vh,300,380),lcl:K(Hh,0,4e3),lfc:K(En,0,18e3),el:K(En,0,18e3),frz:K(En,0,18e3),cape03:K(li,0,5e3),pwat:K(Xh,0,70),t850:K(Xe,-30,45),td850:K(ta,-40,28),w850:K(je,0,40),wdir:K(cu,0,360),wmax:K(Jh,0,60),w3k:Q("diverging"),shear06:K(je,0,40),conv:Q("diverging"),vort:Q("diverging"),mconv:Q("diverging"),rotlow:Q("diverging"),uh25:K(lu,0,600),ctop:K(En,0,18e3),cbase:K(En,0,18e3),cfr:K(Yh,0,100),clwc:K(Kh,0,6),lwp:K(Qh,0,6e3),refl1k:K(Fn,5,80),echotop:K(En,0,18e3),vil:K(Zh,0,80),t925:K(Xe,-30,45),t700:K(Xe,-30,45),t500:K(Xe,-30,45),td925:K(ta,-40,28),td700:K(ta,-40,28),td500:K(ta,-40,28),shear01:K(je,0,40),shear03:K(je,0,40),div:Q("diverging"),precip:K(tu,0,150),paccum:K(eu,0,100),snowaccum:K(nu,0,40),hailaccum:K(au,0,40),graupel:K(ou,0,10),snowice:K(iu,0,6),hailsize:K(ru,0,120),mslp:K(su,980,1040),mlcape:Z("mlcape","Mixed-layer CAPE (lowest 100 hPa)","J/kg",K(li,0,5e3),0,5e3,[0,1e3,2500,5e3],["0","1000","2500","5000"]),mucape:Z("mucape","Most-unstable CAPE","J/kg",K(li,0,5e3),0,5e3,[0,1e3,2500,5e3],["0","1000","2500","5000"]),li:Z("li","Lifted index (500 hPa)","K",Q("unstable"),-10,10,[-10,0,10],["-10","0","+10"]),showalter:Z("showalter","Showalter index","K",Q("unstable"),-8,8,[-8,0,8],["-8","0","+8"]),kindex:Z("kindex","K index","K",Q("scalar"),0,50,[0,15,30,50],["0","15","30","50"]),totaltotals:Z("totaltotals","Total totals index","K",Q("scalar"),40,70,[40,50,60,70],["40","50","60","70"]),lapse700500:Z("lapse700500","700–500 hPa lapse rate","K/km",Q("scalar"),3,10,[3,5,7,10],["3","5","7","10"]),lapse03:Z("lapse03","0–3 km lapse rate","K/km",Q("scalar"),3,10,[3,5,7,10],["3","5","7","10"]),wbz:Z("wbz","Wet-bulb-zero height","m",Q("height"),0,5e3,[0,1e3,2e3,3e3,5e3],["0","1k","2k","3k","5k"]),convtemp:Z("convtemp","Convective temperature","°C",Q("temp"),-30,45,[-30,-15,0,15,30,45],["-30","-15","0","15","30","45"]),dcape:Z("dcape","Downdraft CAPE (DCAPE)","J/kg",Q("scalar"),0,2e3,[0,500,1e3,2e3],["0","500","1000","2000"]),capeshear:Z("capeshear","CAPE × 0–6 km shear","J·m/(kg·s)",Q("scalar"),0,3e5,[0,75e3,15e4,3e5],["0","75k","150k","300k"]),scp:Z("scp","Supercell composite parameter","—",Q("scalar"),0,20,[0,1,5,10,20],["0","1","5","10","20"]),stp:Z("stp","Significant tornado parameter","—",Q("scalar"),0,10,[0,1,3,6,10],["0","1","3","6","10"]),ehi:Z("ehi","Energy–helicity index","—",Q("scalar"),0,10,[0,1,3,6,10],["0","1","3","6","10"]),ship:Z("ship","Significant hail parameter","—",Q("scalar"),0,5,[0,.5,1,5],["0","0.5","1","5"]),mburst:Z("mburst","Microburst index","—",Q("scalar"),0,5,[0,1,2,5],["0","1","2","5"]),dptdep:Z("dptdep","Surface dew-point depression","K",Q("dry"),0,30,[0,10,20,30],["0","10","20","30"]),qsfc:Z("qsfc","Surface specific humidity","g/kg",Q("moist"),0,25,[0,5,10,15,25],["0","5","10","15","25"]),mixratio:Z("mixratio","Surface water-vapour mixing ratio","g/kg",Q("moist"),0,25,[0,5,10,15,25],["0","5","10","15","25"]),mflux:Z("mflux","Surface moisture flux","g kg⁻¹ m s⁻¹",Q("scalar"),0,400,[0,100,200,300,400],["0","100","200","300","400"]),dryint:Z("dryint","Mid-level dry-air intrusion","%",Q("intrusion"),0,100,[0,25,50,75,100],["0","25","50","75","100"]),blrh:Z("blrh","Boundary-layer relative humidity","%",Q("humid"),0,100,[0,25,50,75,100],["0","25","50","75","100"]),wetbulb:Z("wetbulb","Surface wet-bulb temperature","°C",Q("temp"),-30,45,[-30,-15,0,15,30,45],["-30","-15","0","15","30","45"]),evappot:Z("evappot","Surface evaporation potential","g/kg",Q("dry"),0,20,[0,5,10,20],["0","5","10","20"]),cice:Z("cice","Column-max cloud ice","g/kg",Q("ice"),0,3,[0,.5,1,2,3],["0","0.5","1","2","3"]),iwp:Z("iwp","Ice water path","g/m²",Q("ice"),0,3e3,[0,500,1e3,2e3,3e3],["0","500","1000","2000","3000"]),cttemp:Z("cttemp","Cloud-top temperature","°C",Q("cold"),-80,20,[-80,-60,-40,-20,0,20],["-80","-60","-40","-20","0","20"]),cdepth:Z("cdepth","Cloud depth","m",Q("height"),0,15e3,[0,3e3,6e3,9e3,15e3],["0","3k","6k","9k","15k"]),overshoot:Z("overshoot","Overshooting-top depth","m",Q("scalar"),0,3e3,[0,500,1e3,2e3,3e3],["0","500","1k","2k","3k"]),ctdiv:Z("ctdiv","Cloud-top divergence","10⁻⁴ s⁻¹",Q("diverging"),-100,100,[-100,0,100],["-100","0","+100"]),downdraft:Z("downdraft","Column-max downdraft","m/s",Q("wind"),0,30,[0,10,20,30],["0","10","20","30"]),w925:Z("w925","925 hPa wind speed","m/s",K(je,0,40),0,40,[0,10,20,30,40],["0","10","20","30","40+"]),w700:Z("w700","700 hPa wind speed","m/s",K(je,0,40),0,40,[0,10,20,30,40],["0","10","20","30","40+"]),w500:Z("w500","500 hPa wind speed","m/s",K(ci,0,80),0,80,[0,20,40,60,80],["0","20","40","60","80+"]),w300:Z("w300","300 hPa wind speed","m/s",K(ci,0,80),0,80,[0,20,40,60,80],["0","20","40","60","80+"]),w200:Z("w200","200 hPa wind speed","m/s",K(ci,0,80),0,80,[0,20,40,60,80],["0","20","40","60","80+"]),omega:Z("omega","700 hPa pressure vertical velocity","Pa/s",Q("diverging"),-50,50,[-50,0,50],["-50","0","+50"]),shear08:Z("shear08","0–8 km bulk shear","m/s",Q("wind"),0,50,[0,10,20,35,50],["0","10","20","35","50"]),srh01:Z("srh01","0–1 km storm-relative helicity","m²/s²",Q("diverging"),-300,300,[-300,-150,0,150,300],["-300","-150","0","+150","+300"]),srh03:Z("srh03","0–3 km storm-relative helicity","m²/s²",Q("diverging"),-600,600,[-600,-300,0,300,600],["-600","-300","0","+300","+600"]),srw:Z("srw","Surface storm-relative wind speed","m/s",Q("wind"),0,40,[0,10,20,30,40],["0","10","20","30","40"]),brn:Z("brn","Bulk Richardson number","–",Q("scalar"),0,100,[0,10,25,50,100],["0","10","25","50","100"]),llj:Z("llj","Low-level jet (0–3 km max wind)","m/s",Q("wind"),0,40,[0,10,20,30,40],["0","10","20","30","40"]),ulj:Z("ulj","Upper-level jet (8–12 km max wind)","m/s",Q("wind"),0,80,[0,20,40,60,80],["0","20","40","60","80"]),ucomp:Z("ucomp","Surface u-component wind","m/s",Q("diverging"),-30,30,[-30,0,30],["-30","0","+30"]),vcomp:Z("vcomp","Surface v-component wind","m/s",Q("diverging"),-30,30,[-30,0,30],["-30","0","+30"]),virga:Z("virga","Virga water path","g/m²",Q("rain"),0,2e3,[0,500,1e3,2e3],["0","500","1000","2000"]),vildensity:Z("vildensity","VIL density","g/m³",Q("scalar"),0,5,[0,1,2,3,5],["0","1","2","3","5"]),rainrate:Z("rainrate","Liquid rainfall rate","mm/h",Q("rain"),0,150,[0,10,25,50,100,150],["0","10","25","50","100","150"]),snowrate:Z("snowrate","Frozen precipitation rate","mm/h",Q("ice"),0,150,[0,10,25,50,100,150],["0","10","25","50","100","150"]),z500:Z("z500","500 hPa geopotential height","m",Q("spectral"),4800,6e3,[4800,5200,5500,5800,6e3],["4800","5200","5500","5800","6000"]),thickness:Z("thickness","1000–500 hPa thickness","m",Q("spectral"),4800,6e3,[4800,5200,5500,5800,6e3],["4800","5200","5500","5800","6000"]),tropopause:Z("tropopause","Tropopause height","m",Q("spectral"),5e3,16e3,[5e3,8e3,11e3,14e3,16e3],["5k","8k","11k","14k","16k"]),vortadv:Z("vortadv","500 hPa vorticity advection","10⁻⁹ s⁻²",Q("diverging"),-2e3,2e3,[-2e3,0,2e3],["-2000","0","+2000"]),coldpool:Z("coldpool","Surface cold-pool temperature deficit","K",Q("cool"),0,10,[0,2,4,7,10],["0","2","4","7","10"]),pgrad:Z("pgrad","Surface pressure gradient","hPa/km",Q("scalar"),0,5,[0,1,2,3,5],["0","1","2","3","5"]),tgrad:Z("tgrad","Surface temperature gradient","K/km",Q("scalar"),0,10,[0,2,4,7,10],["0","2","4","7","10"]),tdgrad:Z("tdgrad","Surface dew-point gradient","K/km",Q("scalar"),0,10,[0,2,4,7,10],["0","2","4","7","10"]),...Object.fromEntries(Object.keys(Pn).map(n=>{const t=Pn[n];return[n,Z(n,t.title,t.units,Q(t.legend),t.min,t.max,t.values,t.ticks)]}))});function hu(n,t,e,a,o){switch(o&&Dh(n)&&a.length>=ss(n,t.nx,t.ny)&&C2(t,e,o,a),n){case"refl":uu(t,e,a);break;case"doppler":F2(t,e,a);break;case"cape":ea(t,e,a,"cape");break;case"cin":ea(t,e,a,"cin");break;case"tsfc":_2(t,e,a);break;case"td":R2(t,e,a);break;case"wspd":B2(t,e,a);break;case"psfc":L2(t,e,a);break;case"ltg":break;case"vis":j2(t,e,a);break;case"ir":T2(t,e,a);break;case"rh":U2(t,e,a);break;case"thetae":W2(t,e,a);break;case"lcl":$2(t,e,a);break;case"lfc":ea(t,e,a,"lfc");break;case"el":ea(t,e,a,"el");break;case"frz":E2(t,e,a);break;case"cape03":ea(t,e,a,"cape03");break;case"pwat":V2(t,e,a);break;case"t850":hi(t,e,a,85e3);break;case"t500":hi(t,e,a,5e4);break;case"t700":hi(t,e,a,7e4);break;case"t925":hi(t,e,a,92500);break;case"td850":ui(t,e,a,85e3);break;case"td500":ui(t,e,a,5e4);break;case"td700":ui(t,e,a,7e4);break;case"td925":ui(t,e,a,92500);break;case"w850":oa(t,e,a,85e3);break;case"wdir":H2(t,e,a);break;case"wmax":X2(t,e,a);break;case"w3k":J2(t,e,a,3e3);break;case"shear03":us(t,e,a,3e3);break;case"shear01":us(t,e,a,1e3);break;case"shear06":us(t,e,a,6e3);break;case"conv":xu(t,e,a,!0);break;case"div":xu(t,e,a,!1);break;case"vort":Y2(t,e,a);break;case"mconv":K2(t,e,a);break;case"uh25":Q2(t,e,a);break;case"rotlow":yy(t,e,a);break;case"ctop":Z2(t,e,a);break;case"cbase":ty(t,e,a);break;case"cfr":ey(t,e,a);break;case"clwc":ny(t,e,a);break;case"lwp":ay(t,e,a);break;case"refl1k":oy(t,e,a,1e3);break;case"echotop":iy(t,e,a);break;case"vil":ry(t,e,a);break;case"precip":ly(t,e,a);break;case"paccum":cy(t,e,a);break;case"snowaccum":hy(t,e,a);break;case"hailaccum":uy(t,e,a);break;case"preciptype":wy(t,e,a);break;case"graupel":fy(t,e,a);break;case"snowice":my(t,e,a);break;case"hailsize":py(t,e,a);break;case"mslp":xy(t,e,a);break;case"w925":oa(t,e,a,92500);break;case"w700":oa(t,e,a,7e4);break;case"w500":oa(t,e,a,5e4);break;case"w300":oa(t,e,a,3e4);break;case"w200":oa(t,e,a,2e4);break;case"mlcape":case"mucape":ea(t,e,a,n);break;case"li":case"showalter":case"kindex":case"totaltotals":case"lapse700500":case"lapse03":case"wbz":case"convtemp":case"dcape":case"capeshear":case"scp":case"stp":case"ehi":case"ship":case"mburst":case"dptdep":case"qsfc":case"mixratio":case"mflux":case"dryint":case"blrh":case"wetbulb":case"evappot":case"cice":case"iwp":case"cttemp":case"cdepth":case"overshoot":case"ctdiv":case"downdraft":case"omega":case"shear08":case"srh01":case"srh03":case"srw":case"brn":case"llj":case"ulj":case"ucomp":case"vcomp":case"virga":case"vildensity":case"hydrometeor":case"rainrate":case"snowrate":case"z500":case"thickness":case"tropopause":case"vortadv":case"coldpool":case"pgrad":case"tgrad":case"tdgrad":m2(n,t,e,a);break;case"elev":case"slope":case"aspect":case"orog":case"sst":case"coast":case"wkind":case"soilm":case"vegc":case"albedo":case"rough":w1(n)&&g1(n,t,e,a);break;default:ns(n)&&as(n,t,e,a);break}}function dt(n,t,e,a){return(n+(a-1-t)*e)*4}function uu(n,t,e){const{nx:a,ny:o,nz:r}=n,i=a*o,s=Ue(n,t),l=new Float64Array(i);for(let c=0;c<r;c++)for(let h=0;h<i;h++){const u=Or(t,h+c*i,c,s[h]);u>l[h]&&(l[h]=u)}for(let c=0;c<o;c++)for(let h=0;h<a;h++)cs(lh(l[h+c*a]),e,dt(h,c,a,o))}function j2(n,t,e){var l,c;const{nx:a,ny:o}=n,{depth:r}=Zo(n,t),i=Ii(a*o),s=Li(n);for(let h=0;h<o;h++)for(let u=0;u<a;u++){const d=u+h*a,p=s?s[d]:0,f=Ni(0,((l=i.soil)==null?void 0:l[d])??.4,((c=i.veg)==null?void 0:c[d])??.3),y=1-Math.exp(-Math.max(0,t.snowDepth[d]||0)/.015),x=(f+(.75-f)*y)*(1-p)+.06*p,w=mh(r[d]),m=w+(1-w)**2*x/(1-w*x),g=18+Lt(m,0,1)*237|0,v=dt(u,h,a,o);e[v]=g,e[v+1]=g,e[v+2]=Math.min(255,g+4),e[v+3]=255}}function T2(n,t,e){const{nx:a,ny:o}=n,r=ph(n,t);for(let i=0;i<o;i++)for(let s=0;s<a;s++)P2(r[s+i*a],e,dt(s,i,a,o))}function P2(n,t,e){bt(Math.min(40,Math.max(-90,n)),Wh,t,e,255)}function F2(n,t,e){const{nx:a,ny:o,nz:r,lv:i}=n,s=(a-1)*.5,l=(o-1)*.5,c=Math.max(1,Math.min(r-2,Math.round(i.faceOf(1500))));let h=0,u=0,d=0;for(let y=0;y<o;y++)for(let x=0;x<a;x++)h+=n.uCenter(t.u,x,y,c),u+=n.vCenter(t.v,x,y,c),d++;const p=h/Math.max(1,d),f=u/Math.max(1,d);for(let y=0;y<o;y++)for(let x=0;x<a;x++){const w=x-s,m=y-l,g=Math.hypot(w,m);let v=0;if(g>.5){const b=n.uCenter(t.u,x,y,c)-p,k=n.vCenter(t.v,x,y,c)-f;v=(b*w+k*m)/g}D2(v,e,dt(x,y,a,o))}}function ea(n,t,e,a){Xa(n,t,a==="mlcape"?"mixed":a==="mucape"?"unstable":"surface",(r,i,s)=>{const l=dt(i,s,n.nx,n.ny);a==="cin"?O2(r.cin,e,l):a==="cape03"?pu(r.cape03*10,e,l):a==="lfc"?na(r.lfc,e,l):a==="el"?na(r.el,e,l):pu(r.cape,e,l)})}function na(n,t,e){if(n<=0){t[e]=qt[1],t[e+1]=qt[2],t[e+2]=qt[3],t[e+3]=255;return}bt(Lt(n,0,18e3),En,t,e,255)}function E2(n,t,e){const{nx:a,ny:o,nz:r,lv:i}=n;for(let s=0;s<o;s++)for(let l=0;l<a;l++){let c=0;const h=Math.min(r-1,nt(a,l,s));let u=yt(t.theta[n.idx(l,s,h)],t.p0[h]);for(let d=h+1;d<r;d++){const p=yt(t.theta[n.idx(l,s,d)],t.p0[d]);if(u>273.15&&p<=273.15){const f=(u-273.15)/Math.max(1e-6,u-p);c=i.heightAt(d-1+f);break}u=p}na(c,e,dt(l,s,a,o))}}function _2(n,t,e){const{nx:a,ny:o}=n,r=we(n,t);for(let i=0;i<o;i++)for(let s=0;s<a;s++){const c=(t.t2m?t.t2m[s+i*a]:r(s,i).T)-273.15;fu(c,e,dt(s,i,a,o))}}function R2(n,t,e){const{nx:a,ny:o}=n,r=we(n,t);for(let i=0;i<o;i++)for(let s=0;s<a;s++){const{qv:l,p:c}=r(s,i),h=l*c/(.622+l),u=Je(Math.max(1,h));mu(u,e,dt(s,i,a,o))}}function B2(n,t,e){const{nx:a,ny:o,nz:r}=n;for(let i=0;i<o;i++)for(let s=0;s<a;s++){const l=Math.min(r-1,nt(a,s,i)),c=t.wind10?t.wind10[s+i*a]:Math.hypot(n.uCenter(t.u,s,i,l),n.vCenter(t.v,s,i,l));N2(c,e,dt(s,i,a,o))}}function L2(n,t,e){const{nx:a,ny:o,nz:r}=n;for(let i=0;i<o;i++)for(let s=0;s<a;s++){const l=Math.min(r-1,nt(a,s,i)),c=t.rho0[l]/100,h=s/Math.max(1,a-1),u=i/Math.max(1,o-1),d=t.p[n.idx(s,i,l)]*c+Ji(h,u);aa(d,-12,12,e,dt(s,i,a,o))}}function du(n,t,e){const{nx:a,ny:o}=n;for(let r=0;r<o;r++)for(let i=0;i<a;i++){const s=t[i+r*a]??0;G2(s,e,dt(i,r,a,o))}}function I2(n,t,e){cs(n,t,e)}function cs(n,t,e){if(!Number.isFinite(n)||n<5){t[e]=qt[1],t[e+1]=qt[2],t[e+2]=qt[3],t[e+3]=255;return}bt(Math.min(80,n),Fn,t,e,255)}function D2(n,t,e){bt(Math.min(40,Math.max(-40,n)),Gh,t,e,255)}function fu(n,t,e){bt(Math.min(45,Math.max(-30,n)),Xe,t,e,255)}function mu(n,t,e){bt(Math.min(28,Math.max(-40,n)),ta,t,e,255)}function O2(n,t,e){if(n<10){t[e]=qt[1],t[e+1]=qt[2],t[e+2]=qt[3],t[e+3]=255;return}const a=[[10,105,105,105],[50,67,96,117],[100,167,200,206],[200,232,209,134],[300,220,65,16],[400,115,8,138]];bt(Math.min(400,n),a,t,e,255)}function N2(n,t,e){bt(Math.min(40,Math.max(0,n)),je,t,e,255)}function G2(n,t,e){if(n<.4){t[e]=qt[1],t[e+1]=qt[2],t[e+2]=qt[3],t[e+3]=255;return}const a=[[.4,226,123,18],[5,220,65,16],[15,148,15,73],[30,233,213,192]];bt(Math.min(40,n),a,t,e,255)}function pu(n,t,e){if(n<100){t[e]=qt[1],t[e+1]=qt[2],t[e+2]=qt[3],t[e+3]=255;return}bt(Math.min(5e3,n),Uh,t,e,255)}function aa(n,t,e,a,o){const r=(n-t)/Math.max(1e-6,e-t);bt(Lt(r,0,1),rt.diverging,a,o,255)}function bt(n,t,e,a,o){const r=Number.isFinite(n)?n:t[0][0];let i=0;for(;i<t.length-1&&r>t[i+1][0];)i++;const s=t[i],l=t[Math.min(t.length-1,i+1)],c=s[0]===l[0]?0:(r-s[0])/Math.max(1e-6,l[0]-s[0]),h=Math.min(1,Math.max(0,c));e[a]=s[1]+(l[1]-s[1])*h|0,e[a+1]=s[2]+(l[2]-s[2])*h|0,e[a+2]=s[3]+(l[3]-s[3])*h|0,e[a+3]=o}function Lt(n,t,e){return n<t?t:n>e?e:n}function yu(n,t){const e=Math.max(0,n);return e<=1e-12?-80:Je(Math.max(1,e*t/(.622+e)))}function U2(n,t,e){const{nx:a,ny:o}=n,r=we(n,t);for(let i=0;i<o;i++)for(let s=0;s<a;s++){const{T:l,qv:c,p:h}=r(s,i),u=Pt(l,h),d=u>1e-12?c/u*100:0;bt(Lt(d,0,100),$h,e,dt(s,i,a,o),255)}}function W2(n,t,e){const{nx:a,ny:o}=n,r=we(n,t);for(let i=0;i<o;i++)for(let s=0;s<a;s++){const{T:l,qv:c,p:h}=r(s,i);bt(Lt(Wr(l,h,c),300,380),Vh,e,dt(s,i,a,o),255)}}function $2(n,t,e){const{nx:a,ny:o}=n,r=we(n,t);for(let i=0;i<o;i++)for(let s=0;s<a;s++){const{T:l,qv:c,p:h}=r(s,i),u=l-273.15,d=yu(c,h),p=Lt(125*(u-d),0,4e3);bt(p,Hh,e,dt(s,i,a,o),255)}}function V2(n,t,e){const{nx:a,ny:o,nz:r,lv:i}=n;for(let s=0;s<o;s++)for(let l=0;l<a;l++){let c=0;const h=Math.min(r-1,nt(a,l,s));for(let u=h;u<r;u++){const d=n.idx(l,s,u);c+=t.rho0[u]*Math.max(0,t.qv[d])*i.h[u]}bt(Lt(c,0,70),Xh,e,dt(l,s,a,o),255)}}function hs(n,t,e,a,o,r){const{nx:i,ny:s}=n,l=Wa(t,a);for(let c=0;c<s;c++)for(let h=0;h<i;h++){const u=dt(h,c,i,s),d=nt(i,h,c);d>l.k+Math.round(l.up)?bt(0,[qt],e,u,255):r($a(l,p=>o(h,c,Math.max(p,d))),u)}}function hi(n,t,e,a){hs(n,t,e,a,(o,r,i)=>yt(t.theta[n.idx(o,r,i)],t.p0[i])-273.15,(o,r)=>fu(o,e,r))}function ui(n,t,e,a){hs(n,t,e,a,(o,r,i)=>yu(t.qv[n.idx(o,r,i)],t.p0[i]),(o,r)=>mu(o,e,r))}function oa(n,t,e,a){const o=a<=5e4,r=o?80:40,i=o?ci:je;hs(n,t,e,a,(s,l,c)=>Math.hypot(n.uCenter(t.u,s,l,c),n.vCenter(t.v,s,l,c)),(s,l)=>bt(Lt(s,0,r),i,e,l,255))}function H2(n,t,e){const{nx:a,ny:o}=n;for(let r=0;r<o;r++)for(let i=0;i<a;i++){const s=nt(a,i,r),l=n.uCenter(t.u,i,r,s),c=n.vCenter(t.v,i,r,s),{dir:h,spd:u}=Xd(l,c),d=dt(i,r,a,o);u<.1?(e[d]=qt[1],e[d+1]=qt[2],e[d+2]=qt[3],e[d+3]=255):bt(h,cu,e,d,255)}}function X2(n,t,e){const{nx:a,ny:o,nz:r}=n;for(let i=0;i<o;i++)for(let s=0;s<a;s++){let l=0;for(let c=0;c<r;c++){const h=n.wCenter(t.w,s,i,c);h>l&&(l=h)}bt(Lt(l,0,60),Jh,e,dt(s,i,a,o),255)}}function us(n,t,e,a){const{nx:o,ny:r}=n;for(let i=0;i<r;i++)for(let s=0;s<o;s++){const l=Yn(n,t,s,i,nt(o,s,i),a);bt(Lt(l,0,40),je,e,dt(s,i,o,r),255)}}function J2(n,t,e,a){const{nx:o,ny:r,nz:i,lv:s}=n,l=Math.min(i-2,Math.max(0,Math.round(s.faceOf(a))));for(let c=0;c<r;c++)for(let h=0;h<o;h++)aa(n.wCenter(t.w,h,c,l),-30,30,e,dt(h,c,o,r))}function xu(n,t,e,a=!0){const{nx:o,ny:r,nz:i,dx:s,dy:l}=n;for(let c=0;c<r;c++)for(let h=0;h<o;h++){const u=Math.min(i-1,nt(o,h,c)),d=Math.min(o-1,h+1),p=Math.max(0,h-1),f=Math.min(r-1,c+1),y=Math.max(0,c-1),x=(n.uCenter(t.u,d,c,u)-n.uCenter(t.u,p,c,u))/Math.max(.001,(d-p)*s),w=(n.vCenter(t.v,h,f,u)-n.vCenter(t.v,h,y,u))/Math.max(.001,(f-y)*l),m=-(x+w)*1e4,g=a?m:-m;aa(g,-50,50,e,dt(h,c,o,r))}}function Y2(n,t,e){const{nx:a,ny:o,nz:r,dx:i,dy:s}=n;for(let l=0;l<o;l++)for(let c=0;c<a;c++){const h=Math.min(r-1,nt(a,c,l)),u=Math.min(a-1,c+1),d=Math.max(0,c-1),p=Math.min(o-1,l+1),f=Math.max(0,l-1),y=(n.vCenter(t.v,u,l,h)-n.vCenter(t.v,d,l,h))/Math.max(.001,(u-d)*i),x=(n.uCenter(t.u,c,p,h)-n.uCenter(t.u,c,f,h))/Math.max(.001,(p-f)*s),w=(y-x)*1e4;aa(w,-50,50,e,dt(c,l,a,o))}}function K2(n,t,e){const{nx:a,ny:o,nz:r,dx:i,dy:s}=n;for(let l=0;l<o;l++)for(let c=0;c<a;c++){const h=Math.min(r-1,nt(a,c,l)),u=Math.min(a-1,c+1),d=Math.max(0,c-1),p=Math.min(o-1,l+1),f=Math.max(0,l-1),y=Math.max(0,t.qv[n.idx(u,l,h)]),x=Math.max(0,t.qv[n.idx(d,l,h)]),w=Math.max(0,t.qv[n.idx(c,p,h)]),m=Math.max(0,t.qv[n.idx(c,f,h)]),g=(y*n.uCenter(t.u,u,l,h)-x*n.uCenter(t.u,d,l,h))/Math.max(.001,(u-d)*i),v=(w*n.vCenter(t.v,c,p,h)-m*n.vCenter(t.v,c,f,h))/Math.max(.001,(p-f)*s),b=-(g+v)*1e6;aa(b,-80,80,e,dt(c,l,a,o))}}function Q2(n,t,e){const{nx:a,ny:o}=n,r=Ge(n,t);for(let i=0;i<o;i++)for(let s=0;s<a;s++)bt(Lt(Math.abs(r[s+a*i]),0,600),lu,e,dt(s,i,a,o),255)}function Z2(n,t,e){const{nx:a,ny:o,lv:r}=n;for(let i=0;i<o;i++)for(let s=0;s<a;s++)na(r.zf[Ja(t,n,s,i)+1],e,dt(s,i,a,o))}function ty(n,t,e){const{nx:a,ny:o,lv:r}=n;for(let i=0;i<o;i++)for(let s=0;s<a;s++){const l=Yr(t,n,s,i),c=nt(a,s,i);na(l<0?0:Math.max(.5*r.h[c],r.zf[l]-r.zf[c]),e,dt(s,i,a,o))}}function ey(n,t,e){const{nx:a,ny:o}=n,{depth:r}=Zo(n,t);for(let i=0;i<o;i++)for(let s=0;s<a;s++)bt(100*(1-Math.exp(-r[s+i*a])),Yh,e,dt(s,i,a,o),255)}function ny(n,t,e){const{nx:a,ny:o,nz:r}=n;for(let i=0;i<o;i++)for(let s=0;s<a;s++){let l=0;for(let c=nt(a,s,i);c<r;c++){const h=Math.max(0,t.qc[n.idx(s,i,c)]);h>l&&(l=h)}bt(Lt(l*1e3,0,6),Kh,e,dt(s,i,a,o),255)}}function ay(n,t,e){const{nx:a,ny:o,nz:r,lv:i}=n;for(let s=0;s<o;s++)for(let l=0;l<a;l++){let c=0;for(let h=nt(a,l,s);h<r;h++){const u=n.idx(l,s,h);c+=t.rho0[h]*Math.max(0,t.qc[u])*i.h[h]*1e3}bt(Lt(c,0,6e3),Qh,e,dt(l,s,a,o),255)}}function oy(n,t,e,a){const{nx:o,ny:r,nz:i,lv:s}=n,l=Lt(Math.round(s.levelOf(a)),0,i-1),c=Ue(n,t);for(let h=0;h<r;h++)for(let u=0;u<o;u++){const d=u+h*o;cs(Na(t,d+l*o*r,l,c[d]),e,dt(u,h,o,r))}}function iy(n,t,e){const{nx:a,ny:o}=n,r=Ue(n,t);for(let i=0;i<o;i++)for(let s=0;s<a;s++){const l=s+i*a;na(hh(n,t,l,r[l]),e,dt(s,i,a,o))}}function ry(n,t,e){const{nx:a,ny:o}=n,r=Ue(n,t);for(let i=0;i<o;i++)for(let s=0;s<a;s++){const l=s+i*a;bt(Lt(uh(n,t,l,r[l]),0,80),Zh,e,dt(s,i,a,o),255)}}const sy=[qt,[26,60,120,224],[52,176,122,216],[78,56,176,96],[100,220,240,255]];function ly(n,t,e){const{nx:a,ny:o}=n;for(let r=0;r<o;r++)for(let i=0;i<a;i++){const s=Math.max(0,t.precipRate[i+r*a]||0);bt(Lt(s,0,150),tu,e,dt(i,r,a,o),255)}}function cy(n,t,e){const{nx:a,ny:o}=n;for(let r=0;r<o;r++)for(let i=0;i<a;i++){const s=i+r*a,l=dy(t,s);bt(Lt(l,0,100),eu,e,dt(i,r,a,o),255)}}function hy(n,t,e){const{nx:a,ny:o}=n;for(let r=0;r<o;r++)for(let i=0;i<a;i++){const s=Math.max(0,t.snowDepth[i+r*a]||0)*100;bt(Lt(s,0,40),nu,e,dt(i,r,a,o),255)}}function uy(n,t,e){const{nx:a,ny:o}=n;for(let r=0;r<o;r++)for(let i=0;i<a;i++){const s=Math.max(0,(t.hailLying??t.hailAccum)[i+r*a]||0);bt(Lt(s,0,40),au,e,dt(i,r,a,o),255)}}function dy(n,t){return Math.max(0,n.rainAccum[t]||0)+Math.max(0,n.snowAccum[t]||0)+Math.max(0,n.hailAccum[t]||0)}function fy(n,t,e){const{nx:a,ny:o,nz:r}=n;for(let i=0;i<o;i++)for(let s=0;s<a;s++){let l=0;for(let c=0;c<r;c++){const h=Math.max(0,t.qg[n.idx(s,i,c)]);h>l&&(l=h)}bt(Lt(l*1e3,0,10),ou,e,dt(s,i,a,o),255)}}function my(n,t,e){const{nx:a,ny:o,nz:r}=n;for(let i=0;i<o;i++)for(let s=0;s<a;s++){let l=0;for(let c=0;c<r;c++){const h=n.idx(s,i,c),u=Math.max(0,t.qi[h])+Math.max(0,t.qs[h]);u>l&&(l=u)}bt(Lt(l*1e3,0,6),iu,e,dt(s,i,a,o),255)}}function py(n,t,e){const{nx:a,ny:o}=n,r=Oa(n,t,Ge(n,t));for(let i=0;i<o;i++)for(let s=0;s<a;s++)bt(Lt(r[s+a*i],0,120),ru,e,dt(s,i,a,o),255)}function yy(n,t,e){const{nx:a,ny:o}=n,r=U0(n,t);for(let i=0;i<o;i++)for(let s=0;s<a;s++)aa(Lt(r[s+a*i]*1e3,-6,6),-6,6,e,dt(s,i,a,o))}function xy(n,t,e){const{nx:a,ny:o,lv:r}=n,i=9.80665/287.05,s=Math.max(1,a-1),l=Math.max(1,o-1);for(let c=0;c<o;c++){const h=c/l;for(let u=0;u<a;u++){const d=nt(a,u,c),p=n.idx(u,c,d),f=t.p0[d],y=t.rho0[d],x=r.zc[d],w=f+y*t.p[p],m=yt(t.theta[p],f)*(1+.608*Math.max(0,t.qv[p])),v=w*Math.exp(i*x/Math.max(180,m))/100+Ji(u/s,h);bt(Lt(v,980,1040),su,e,dt(u,c,a,o),255)}}}function wy(n,t,e){const{nx:a,ny:o,nz:r}=n,i=Oa(n,t,Ge(n,t));for(let s=0;s<o;s++)for(let l=0;l<a;l++){const c=l+s*a,h=Math.max(0,t.precipRate[c]||0),u=by(n,t,l,s,r,h,i[c]);bt(u*26,sy,e,dt(l,s,a,o),255)}}const gy=5,vy=2e-5;function by(n,t,e,a,o,r,i){if(r<.05)return 0;const s=Math.min(o-1,nt(n.nx,e,a));if(i>=gy&&t.qh[n.idx(e,a,s)]*t.rho0[s]>vy)return 4;let l=-1;for(let h=s;h<o;h++){const u=n.idx(e,a,h);if(t.qr[u]+t.qi[u]+t.qs[u]+t.qg[u]+t.qh[u]>1e-5){l=h;break}}const c=yt(t.theta[n.idx(e,a,s)],t.p0[s])-273.15;if(l>=0){const h=n.idx(e,a,l),u=Math.max(0,t.qr[h]),d=Math.max(0,t.qi[h])+Math.max(0,t.qs[h])+Math.max(0,t.qg[h])+Math.max(0,t.qh[h]);if(Math.max(0,t.qg[h])+Math.max(0,t.qh[h])>u+d*.5&&c<8)return 2;if(d>u*1.5&&c<=1)return 1;if(d>u&&c<=3)return 2}return c<=.5?1:c<=3?2:3}function My(n,t=Math.random){if(!(n>0))return 0;let e=0;for(let a=n;a>0;a-=20){const o=Math.exp(-Math.min(20,a));for(let r=t();r>o;r*=t())e++}return e}const ds=.4,ky=5e-4;function fs(n,t){const{nx:e,ny:a,nz:o,dx:r,dy:i,lv:s}=n,l=e*a,c=new Float32Array(l),h=new Float32Array(l),u=new Float64Array(l),d=new Float64Array(l).fill(-1),p=Int32Array.from({length:l},(q,z)=>nt(e,z%e,Math.floor(z/e))),{qg:f,qh:y,qi:x,qs:w,w:m,theta:g}=t;for(let q=0;q<o;q++){const z=Xt(t.p0[q]),A=t.rho0[q],C=s.h[q],S=q*l;for(let T=0;T<l;T++){if(q<p[T])continue;const j=T+S,E=f[j]+y[j],F=x[j]+w[j];u[T]+=A*(E+F)*C;const _=g[j]*z-273.15;d[T]<0&&_<=-15&&(d[T]=Math.max(0,.5*(m[j]+m[j+l]))*E*1e3),_<=-10&&_>=-25&&F>1e-5&&E>h[T]&&(h[T]=E)}}for(let q=0;q<l;q++)c[q]=.95*.042*Math.max(0,d[q])+.05*.2*u[q];const v=new Float32Array(l),b=new Uint8Array(l),k=ky*Math.min(1,2e3/Math.max(r,i)),M=r*i/1e6/5;for(let q=0;q<l;q++){if(b[q]||c[q]<.01)continue;const z=[q];b[q]=1;let A=0,C=0,S=0;for(let j=0;j<z.length;j++){const E=z[j];A+=c[E]*M,C=Math.max(C,c[E]),S=Math.max(S,h[E]);const F=E%e,_=E/e|0;for(let B=Math.max(0,_-1);B<=Math.min(a-1,_+1);B++)for(let R=Math.max(0,F-1);R<=Math.min(e-1,F+1);R++){const L=R+B*e;b[L]||c[L]<.01||(b[L]=1,z.push(L))}}const T=gu(A);if(!(S<k||T<=0))for(const j of z)v[j]=T*c[j]/C}return v}function wu(n,t){const e=new Map;for(const a of n)e.set(a.stormId,(e.get(a.stormId)??0)+a.product);return n.flatMap(a=>{const o=a.product/Math.max(1e-9,e.get(a.stormId)??0);return Array(My(a.rate*o/60*t)).fill(a)})}function gu(n){return n<ds?0:n}function ms(n,t,e){const{nx:a,ny:o}=n,r=new Float32Array(a*o),i=new Map;for(const p of t){const f=p.i+p.j*a,y=Math.max(p.product||p.rate,p.rate);y>r[f]&&(r[f]=y);const x=i.get(f);(!x||y>=(x.product||x.rate))&&i.set(f,p)}const s=new Uint8Array(a*o),l=[],c=[];for(let p=0;p<o;p++)for(let f=0;f<a;f++){const y=f+p*a;if(s[y]||r[y]<ds)continue;const x=[];let w=0,m=0,g=0,v=0;for(c.length=0,c.push(y),s[y]=1;c.length;){const b=c.pop();x.push(b);const k=r[b];k>w&&(w=k);const M=b%a,q=b/a|0;m+=M*k,g+=q*k,v+=k;for(let z=-1;z<=1;z++)for(let A=-1;A<=1;A++){if(!A&&!z)continue;const C=M+A,S=q+z;if(C<0||S<0||C>=a||S>=o)continue;const T=C+S*a;s[T]||r[T]<ds||(s[T]=1,c.push(T))}}l.push({id:l.length+1,cells:x,peak:w,cx:v?m/v:f,cy:v?g/v:p})}const h=new Set,u=[],d=[];for(const p of l){let f=gu(p.peak),y=-1,x=1e9;for(let w=0;w<e.length;w++){if(h.has(w))continue;const m=Math.hypot(e[w].x-p.cx,e[w].y-p.cy);m<x&&(x=m,y=w)}y>=0&&x<=8&&(h.add(y),f=e[y].rate*.65+f*.35),u.push({x:p.cx,y:p.cy,rate:f});for(const w of p.cells){const m=i.get(w);m&&d.push({...m,stormId:p.id,product:r[w],rate:f})}}return{candidates:d,product:r,memory:u}}const qy=1e3;function vu(n,t,e,a,o,r,i,s){const l=(i+Math.floor(Math.random()*Math.max(1,s)))*qy,c=Math.random()*Math.PI*2,h=d=>Math.max(0,Math.min(e-1,d)),u=d=>Math.max(0,Math.min(a-1,d));return{i:h(n+Math.round(Math.cos(c)*l/Math.max(o,1))),j:u(t+Math.round(Math.sin(c)*l/Math.max(r,1)))}}function bu(n,t,e,a,o){let r=e,i=a;const s=Math.abs(e-n)+Math.abs(a-t)+2;for(let l=0;l<s;l++){if(o(r,i))return{i:r,j:i};if(r===n&&i===t)break;r!==n&&(r+=r<n?1:-1),i!==t&&(i+=i<t?1:-1)}return{i:n,j:t}}let ps=new Float32Array(0),ys=new Float32Array(0);const Mu=new Int32Array(8);function zy(n,t,e,a,o,r){const i=ct().horizMixing;if(i<=0||e<=0)return;const s=.07+.05*i,l=Math.min(.55,1-Math.exp(-s*e)),{nx:c,ny:h,nz:u}=n;Te(n.wrap,t.theta,a,c,h,u,l,.35,r,!1),Te(n.wrap,t.qv,o,c,h,u,l,2e-5,r,!0),Te(n.wrap,t.qc,null,c,h,u,l,1e-5,r,!0),Te(n.wrap,t.qr,null,c,h,u,l,1e-5,r,!0),Te(n.wrap,t.qi,null,c,h,u,l,1e-6,r,!0),Te(n.wrap,t.qs,null,c,h,u,l,1e-6,r,!0),Te(n.wrap,t.qg,null,c,h,u,l,1e-6,r,!0),Te(n.wrap,t.qh,null,c,h,u,l,1e-6,r,!0),Te(n.wrap,t.ni,null,c,h,u,l,1,r,!0),Te(n.wrap,t.w,null,c,h,u+1,l,.3,r,!1,!0)}function Ay(n){return ps.length<n&&(ps=new Float32Array(n)),ys.length<n&&(ys=new Float32Array(n)),[ps,ys]}function Te(n,t,e,a,o,r,i,s,l,c,h=!1){const u=a*o,[d,p]=Ay(u),f=h?1:0,y=h?r-1:r;for(let x=f;x<y;x++){const w=x*u;if(!l&&!e){let m=!0;for(let g=w,v=w+u;g<v;g++){const b=t[g];if(b>=s||b<0){m=!1;break}}if(m)continue}for(let m=0;m<u;m++){if(l?h?x<=l[m]:x<l[m]:!1){d[m]=0;continue}d[m]=e?t[w+m]-e[w+m]:t[w+m]}p.set(d);for(let m=0;m<o;m++){const g=m*a;for(let v=0;v<a;v++){const b=g+v;if(l?h?x<=l[b]:x<l[b]:!1)continue;const M=d[b];if(Math.abs(M)<s)continue;let q=0,z=0,A=0,C=!0;if(!l&&v>0&&v<a-1&&m>0&&m<o-1){const E=d[b-a-1],F=d[b-a],_=d[b-a+1],B=d[b-1],R=d[b+1],L=d[b+a-1],O=d[b+a],N=d[b+a+1];if(M>0?E>M||F>M||_>M||B>M||R>M||L>M||O>M||N>M:E<M||F<M||_<M||B<M||R<M||L<M||O<M||N<M)continue}for(let E=-1;E<=1;E++){const F=n?Ot(m+E,o,!0):m+E;if(!(F<0||F>=o))for(let _=-1;_<=1;_++){if(_===0&&E===0)continue;const B=n?Ot(v+_,a,!0):v+_;if(B<0||B>=a)continue;const R=F*a+B;if(l?h?x<=l[R]:x<l[R]:!1)continue;const O=d[R];q+=O,z++,(M>0?O>M:O<M)&&(C=!1),Math.abs(O)<Math.abs(M)&&(Mu[A++]=R)}}if(!C||z<3||A===0)continue;const S=q/z;if(Math.abs(M)<=1.22*Math.abs(S))continue;const T=i*(M-S);p[b]-=T;const j=T/A;for(let E=0;E<A;E++)p[Mu[E]]+=j}}for(let m=0;m<u;m++){if(l?h?x<=l[m]:x<l[m]:!1)continue;let v=p[m];c&&!e&&v<0&&(v=0);const b=w+m;if(e){const k=e[b]+v;t[b]=c&&k<0?0:k}else t[b]=v}}}const Sy=.003;function Cy(n,t,e,a,o,r=1){let i=n,s=Math.max(0,t),l=Math.max(0,e);const c=i*o,h=Dt,u=Math.max(1e-6,Ae(ze(c),a)),d=s-u;if(d>0){if(l<1e-6&&d<Sy*u)return{theta:i,qv:s,qc:l};const p=u*h/(461.5*Math.max(c,1)*Math.max(c,1)),f=h/ot*(i/Math.max(c,1))*o,y=1+p*f;let x=d/Math.max(y,.2);l<1e-5&&(x*=Math.min(1,Math.max(r,0)/12)),s-=x,l+=x,i+=h/ot*x*(i/Math.max(c,1))}else if(l>0){const p=-d;let f=Math.min(l,p);f=rl(i,s,f,a,o,ze),s+=f,l-=f,i-=h/ot*f*(i/Math.max(c,1))}return{theta:i,qv:Math.max(0,s),qc:Math.max(0,l)}}function jy(n,t,e,a,o=1){const{nx:r,ny:i,nz:s}=n,l=r*i,{theta:c,qv:h,qc:u}=t;for(let d=0;d<s;d++){const p=t.p0[d],f=e[d],y=d*l;for(let x=0;x<i;x++){const w=y+x*r;for(let m=0;m<r;m++){if(a&&d<a[m+x*r])continue;const g=w+m,v=h[g],b=u[g];if(b===0&&v>=0&&v<=Math.max(1e-6,Ae(ze(c[g]*f),p)))continue;const k=Cy(t.theta[g],v,b,p,f,o);t.theta[g]=k.theta,t.qv[g]=k.qv,t.qc[g]=k.qc}}}}function Ty(n,t,e,a){const o=Math.max(0,ct().clearSkyCooling)/86400*e;if(!(o>0))return;const{nx:r,ny:i,nz:s,lv:l}=n,c=r*i;for(let h=0;h<c;h++){const u=a?a[h]:0;for(let d=u+Math.max(2,Math.ceil(l.span(u,1500)));d<s;d++){const p=h+d*c;if(t.qc[p]+t.qi[p]>5e-5)continue;const f=t.theta0[d]-t.theta[p],y=f<0?Math.max(f,-o):Math.min(f,o*.25);t.theta[p]+=Math.max(-.2,Math.min(.2,y))}}}function ku(n,t,e,a,o){bf(n,t,e,a,o),Ty(n,t,e,a.openK)}const Py=6e3,qu=20,di=[.5,2],xs=[6,14],Fy=4e3;function zu(n,t){const e=Math.min(n.dx,n.dy);return n.wrap||t||e>Fy?0:Math.max(3,Math.min(Math.round(Py/e),Math.floor(Math.min(n.nx,n.ny)/8)))}function Au([n,t],e){const a=Math.max(0,Math.min(1,(e-n)/(t-n)));return a*a*(3-2*a)}function Ey(n,t,e,a,o){if(a<1)return;const{nx:r,ny:i,nz:s}=n;for(let l=1;l<s;l++)for(let c=0;c<i;c++){const h=Math.min(c,i-1-c);for(let u=0;u<r;u++){h>=a&&u===a&&(u=Math.max(u,r-a));const d=(Math.min(u,r-1-u,h)+.5)/a,p=n.wIdx(u,c,l),f=Math.abs(t[p]);if(d>=1||f<=di[0])continue;const y=Au(di,f)*(1-Au(xs,f));t[p]/=1+e*o/qu*(1-d)*y}}}const _y=`
fn calmEdge(ww: f32, dEdge: i32) -> f32 {
  let near = (f32(dEdge) + 0.5) / max(par.calm, 1.0);
  if (par.calm < 1.0 || near >= 1.0) { return ww; }
  let speed = abs(ww);
  let growing = smoothstep(${di[0].toFixed(1)}, ${di[1].toFixed(1)}, speed) *
    (1.0 - smoothstep(${xs[0].toFixed(1)}, ${xs[1].toFixed(1)}, speed));
  return ww / (1.0 + par.dt * max(par.sponge, 0.0) / ${qu.toFixed(1)} * (1.0 - near) * growing);
}
`,Su=30,Cu=1200;function ju(n,t,e,a){const{nx:o,ny:r,nz:i,dx:s,dy:l,lv:c}=n;ya(t);const h=e/(e+Cu);let u=0,d=0;const p=y=>{for(let x=0;x<i;x++){for(let w=0;w<r;w++){const m=w/Math.max(1,r-1),g=w*o;(!a||x>=a[g])&&y(t.u,n.uIdx(0,w,x),n.uIdx(1,w,x),-1,x,Ho("west",m,x).u,e/s,l*c.h[x]),(!a||x>=a[g+o-1])&&y(t.u,n.uIdx(o,w,x),n.uIdx(o-1,w,x),1,x,Ho("east",m,x).u,e/s,l*c.h[x])}for(let w=0;w<o;w++){const m=w/Math.max(1,o-1);(!a||x>=a[w])&&y(t.v,n.vIdx(w,0,x),n.vIdx(w,1,x),-1,x,Ho("south",m,x).v,e/l,s*c.h[x]),(!a||x>=a[w+(r-1)*o])&&y(t.v,n.vIdx(w,r,x),n.vIdx(w,r-1,x),1,x,Ho("north",m,x).v,e/l,s*c.h[x])}}};if(p((y,x,w,m,g,v,b,k)=>{if(v*m>0){const q=Su*b,z=(y[x]+q*y[w])/(1+q);y[x]=z+(v-z)*h}else y[x]=v;const M=t.rho0[g]*k;u+=M*m*y[x],v*m>0&&(d+=M)}),d<=0)return;const f=u/d;p((y,x,w,m,g,v)=>{v*m>0&&(y[x]-=m*f)})}const Tu=2500;function Ry(n,t,e,a){if(!(e>0))return;const{nx:o,ny:r,nz:i,lv:s}=n,l=Math.min(i,Math.ceil(s.faceOf(Tu))),c=(h,u)=>Math.max(-u,Math.min(u,h));for(let h=0;h<l;h++)for(const[u,d]of[[!0,!1],[!0,!0],[!1,!1],[!1,!0]]){const p=u?r:o,f=u?o:r,y=d?f-1-(f>>2):f>>2,x=(v,b)=>n.idx(u?b:v,u?v:b,h);let w=0,m=0;for(let v=1;v<p-1;v++)w+=t.theta[x(v,y)]/(p-2),m+=t.qv[x(v,y)]/(p-2);const g=d?f-1:0;for(let v=1;v<p-1;v++){const b=u?g:v,k=u?v:g;if(a&&h<a[b+k*o])continue;const M=u?t.u[n.uIdx(b,k,h)]+t.u[n.uIdx(b+1,k,h)]:t.v[n.vIdx(b,k,h)]+t.v[n.vIdx(b,k+1,h)];if(d?M>=0:M<=0)continue;const q=x(1+(v-1+(p>>1))%(p-2),y),z=x(v,g);t.theta[z]+=c(t.theta[q]-w,e),t.qv[z]=Math.max(0,t.qv[z]+c(t.qv[q]-m,e*.002))}}}const Pu=`
@group(1) @binding(0) var<storage, read_write> u: array<f32>;
@group(1) @binding(1) var<storage, read_write> v: array<f32>;
@group(1) @binding(2) var<storage, read> edgeUV: array<f32>;
@group(1) @binding(3) var<storage, read> rho0: array<f32>;
@group(1) @binding(4) var<storage, read_write> flux: array<vec2<f32>>;
${jt(5)}
struct Face { at: i32, inner: i32, onU: bool, side: f32, aim: f32, cr: f32, area: f32 }

/** Lowest open layer of the edge cell that face column c belongs to. */
fn floorOf(c: i32) -> i32 {
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let q = c - 2 * ny;
  let onU = nx * select(c, c - ny, c >= ny) + select(0, nx - 1, c >= ny);
  let onV = select(q, q - nx + nx * (ny - 1), q >= nx);
  return floorAt(select(onV, onU, c < 2 * ny));
}

fn face(c: i32, k: i32) -> Face {
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  let nu = i32(par.nxPlus1);
  let nv = i32(par.nyPlus1);
  var r: Face;
  if (c < 2 * ny) {
    let east = c >= ny;
    let j = select(c, c - ny, east);
    let row = nu * (j + ny * k);
    r.at = row + select(0, nx, east);
    r.inner = row + select(1, nx - 1, east);
    r.onU = true;
    r.side = select(-1.0, 1.0, east);
    r.aim = edgeUV[select(0, ny * nz, east) + j + ny * k];
    r.cr = par.dt * par.invDx;
    r.area = par.dy * par.lev[k].x;
  } else {
    let q = c - 2 * ny;
    let north = q >= nx;
    let i = select(q, q - nx, north);
    let base = i + nx * nv * k;
    r.at = base + select(0, nx * ny, north);
    r.inner = base + select(nx, nx * (ny - 1), north);
    r.onU = false;
    r.side = select(-1.0, 1.0, north);
    r.aim = edgeUV[2 * ny * nz + select(0, nx * nz, north) + i + nx * k];
    r.cr = par.dt * par.invDy;
    r.area = par.dx * par.lev[k].x;
  }
  return r;
}
`,By=n=>`
${n}
${Pu}
@compute @workgroup_size(16)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let c = i32(id.x);
  if (c >= 2 * (i32(par.nx) + i32(par.ny))) { return; }
  let pull = par.dt / (par.dt + ${Cu}.0);
  var sum = vec2<f32>(0.0);
  for (var k: i32 = floorOf(c); k < i32(par.nz); k = k + 1) {
    let r = face(c, k);
    var x = r.aim;
    let open = r.aim * r.side > 0.0;
    if (open) {
      let cw = ${Su}.0 * r.cr;
      if (r.onU) { x = (u[r.at] + cw * u[r.inner]) / (1.0 + cw); }
      else { x = (v[r.at] + cw * v[r.inner]) / (1.0 + cw); }
      x = x + (r.aim - x) * pull;
    }
    if (r.onU) { u[r.at] = x; } else { v[r.at] = x; }
    let m = rho0[k] * r.area * 1e-6;
    sum = sum + vec2<f32>(m * r.side * x, select(0.0, m, open));
  }
  flux[c] = sum;
}
`,Ly=n=>`
${n}
${Pu}
@compute @workgroup_size(16)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let c = i32(id.x);
  let n = 2 * (i32(par.nx) + i32(par.ny));
  if (c >= n) { return; }
  var sum = vec2<f32>(0.0);
  for (var a: i32 = 0; a < n; a = a + 1) { sum = sum + flux[a]; }
  if (sum.y <= 0.0) { return; }
  let fix = sum.x / sum.y;
  for (var k: i32 = floorOf(c); k < i32(par.nz); k = k + 1) {
    let r = face(c, k);
    if (r.aim * r.side <= 0.0) { continue; }
    if (r.onU) { u[r.at] = u[r.at] - r.side * fix; } else { v[r.at] = v[r.at] - r.side * fix; }
  }
}
`,Iy=n=>`
${n}
@group(1) @binding(0) var<storage, read> u: array<f32>;
@group(1) @binding(1) var<storage, read> v: array<f32>;
@group(1) @binding(2) var<storage, read_write> warm: array<vec4<f32>>;
@group(1) @binding(3) var<storage, read> edgeUV: array<f32>;
@group(1) @binding(4) var<storage, read_write> cold: array<vec4<f32>>;

fn waterAt(at: i32, faces: i32) -> vec4<f32> {
  return vec4<f32>(edgeUV[3 * faces + at], edgeUV[4 * faces + at], edgeUV[5 * faces + at], edgeUV[6 * faces + at]);
}

@compute @workgroup_size(16)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let c = i32(id.x);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  let nu = i32(par.nxPlus1);
  let nv = i32(par.nyPlus1);
  if (c >= 2 * (nx + ny)) { return; }
  let faces = 2 * nz * (nx + ny);
  // West and east own the corners.
  let onX = c < 2 * ny;
  let q = c - 2 * ny;
  let i = select(select(q, q - nx, q >= nx), select(0, nx - 1, c >= ny), onX);
  let j = select(select(0, ny - 1, q >= nx), select(c, c - ny, c >= ny), onX);
  if (!onX && (i == 0 || i == nx - 1)) { return; }
  let swing = par.swing;
  let n = select(nx, ny, onX);
  let across = select(ny, nx, onX);
  let a = select(i, j, onX);
  let high = select(j > 0, i > 0, onX);
  let line = select(across / 4, across - 1 - across / 4, high);
  let step = select(1, nx, onX);
  let row = select(line * nx, line, onX);
  let corner = a == 0 || a == n - 1;
  for (var k: i32 = 0; k < nz; k = k + 1) {
    let uu = 0.5 * (u[i + nu * (j + ny * k)] + u[i + 1 + nu * (j + ny * k)]);
    let vv = 0.5 * (v[i + nx * (j + nv * k)] + v[i + nx * (j + 1 + nv * k)]);
    let inX = (i == 0 && uu > 0.0) || (i == nx - 1 && uu < 0.0);
    let inY = (j == 0 && vv > 0.0) || (j == ny - 1 && vv < 0.0);
    let hits = select(0.0, 1.0, inX) + select(0.0, 1.0, inY);
    if (hits < 0.5) { continue; }
    let atX = select(0, ny * nz, i == nx - 1) + j + ny * k;
    let atY = 2 * ny * nz + select(0, nx * nz, j == ny - 1) + i + nx * k;
    let airX = vec2<f32>(edgeUV[faces + atX], edgeUV[2 * faces + atX]);
    let airY = vec2<f32>(edgeUV[faces + atY], edgeUV[2 * faces + atY]);
    let air = (airX * select(0.0, 1.0, inX) + airY * select(0.0, 1.0, inY)) / hits;
    let water = (waterAt(atX, faces) * select(0.0, 1.0, inX) + waterAt(atY, faces) * select(0.0, 1.0, inY)) / hits;
    var gust = vec2<f32>(0.0);
    if (swing > 0.0 && par.lev[k].w - 0.5 * par.lev[k].x < ${Tu}.0 && !corner) {
      let base = row + nx * ny * k;
      var mean = vec2<f32>(0.0);
      for (var m: i32 = 1; m < n - 1; m = m + 1) { mean = mean + warm[base + step * m].xy; }
      mean = mean / f32(n - 2);
      let lim = vec2<f32>(swing, swing * 0.002);
      gust = clamp(warm[base + step * (1 + (a - 1 + n / 2) % (n - 2))].xy - mean, -lim, lim);
    }
    warm[i + nx * (j + ny * k)] = vec4<f32>(air.x + gust.x, max(0.0, air.y + gust.y), water.x, water.y);
    cold[i + nx * (j + ny * k)] = vec4<f32>(water.z, water.w, 0.0, 0.0);
  }
}
`;function Fu(n,t,e){if(e<=0)return;const{nx:a,ny:o,nz:r,lv:i}=n,l=Math.max(2,ct().profileNudgeTau)*3600,c=1-Math.exp(-e/l);if(!(c<1e-8))for(let h=0;h<r;h++){const u=i.zc[h],d=u/n.zTop;let p=c*(.35+1.1*d*d);if(u<2500&&(p*=.2),p<1e-9)continue;const f=t.theta0[h],y=t.qv0[h],x=t.p0[h],w=Xt(x);for(let m=0;m<o;m++)for(let g=0;g<a;g++){const v=n.idx(g,m,h);if(t.qc[v]+t.qr[v]+t.qi[v]+t.qs[v]+t.qg[v]+t.qh[v]>1e-5||Math.abs(t.w[n.wIdx(g,m,h)])>1)continue;const M=f-t.theta[v];if(u<3e3?M>.15&&(t.theta[v]+=M*p):Math.abs(M)>.1&&(t.theta[v]+=M*p),t.qv[v]<y*.85){const q=Math.max(1e-6,Pt(t.theta[v]*w,x));if(t.qv[v]<.75*q){const z=Math.min(y,.8*q);t.qv[v]+=(z-t.qv[v])*p}}t.qv[v]<0&&(t.qv[v]=0)}}}const Eu=1.5,ws=4e3;function Dy(n,t,e){let a=(Math.imul(n+1,73856093)^Math.imul(t+1,19349663)^Math.imul(e+1,83492791))>>>0;return a=Math.imul(a^a>>>16,73244475)>>>0,a=Math.imul(a^a>>>16,73244475)>>>0,a=(a^a>>>16)>>>0,(a&65535)/32768-1}function _u(n,t,e,a,o){const r=n/(e*1004);if(!(r>.005)||!(t>100))return 0;const i=Math.cbrt(9.81/a*r*t);return Math.min(.5,Eu*(r/i)*Math.sqrt(Math.min(1,o*i/t)))}function Oy(n,t,e,a,o,r,i){const{nx:s,ny:l,nz:c,dx:h,dy:u,lv:d}=n;if(!(Math.min(h,u)>ws))for(let p=0;p<l;p++)for(let f=0;f<s;f++){const y=f+p*s,x=i?Math.min(c-1,i[y]):0,w=y+x*s*l,m=_u(a[y],o[y],t.rho0[x],t.theta[w],e);if(m<=0)continue;const g=m*Dy(f,p,r),v=Math.max(1,Math.round(d.span(x,.5*o[y])));for(let b=x;b<Math.min(c,x+v);b++)t.theta[y+b*s*l]+=g}}const st=$o;class Ru{constructor(t,e){P(this,"thermalSwing",0);P(this,"mean",null);P(this,"strips",new Map);P(this,"grid");P(this,"place");this.map=t,this.base=e,this.grid=new ur({nx:st,ny:st,nz:t.nz,zTop:t.zTop,xExtent:st*t.dx,yExtent:st*t.dy,layers:t.lv.plan}),this.place=Gn(t);for(const a of Sr)this.restart(a)}restart(t){const{nz:e}=this.grid,a=st*st,o=xa(this.grid),r=Sm(t),i=this.base;o.theta0.set(r.theta),o.qv0.set(r.qv),o.u0.set(r.u),o.v0.set(r.v),o.p0.set(i.p0),o.rho0.set(i.rho0),o.rho0w.set(i.rho0w);for(let s=0;s<e;s++)o.theta.fill(r.theta[s],s*a,(s+1)*a),o.qv.fill(r.qv[s],s*a,(s+1)*a),o.u.fill(r.u[s],s*(st+1)*st,(s+1)*(st+1)*st),o.v.fill(r.v[s],s*(st+1)*st,(s+1)*(st+1)*st);o.uBal=o.u.slice(),o.vBal=o.v.slice(),this.strips.set(t,{fields:o,ground:null}),A0(t,null)}step(t,e,a){const{nz:o}=this.grid;let r=0;const i={theta:new Float32Array(o),qv:new Float32Array(o),u:new Float32Array(o),v:new Float32Array(o)};for(const[s,l]of this.strips){const c=l.fields,h=this.edgeContext(s,e);l.ground??(l.ground=Fc(this.grid,c,h)),ts(this.grid,c,t,e.radiation.latitudeDeg),ku(this.grid,c,t,h,l.ground),a&&Fu(this.grid,c,t);const u=l.ground;for(let f=0;f<st;f++)r+=_u(u.sh[f],u.zi[f],c.rho0[0],c.theta[f],1e9)/(4*st);const d={theta:new Float32Array(st*o),qv:new Float32Array(st*o),u:new Float32Array(st*o),v:new Float32Array(st*o)},p=st>>1;for(let f=0;f<o;f++)for(let y=0;y<st;y++){const x=y+st*(p+st*f),w=y+st*f;d.theta[w]=c.theta[x]-c.theta0[f],d.qv[w]=c.qv[x]-c.qv0[f],d.u[w]=this.grid.uCenter(c.u,y,p,f)-c.u0[f],d.v[w]=this.grid.vCenter(c.v,y,p,f)-c.v0[f];for(const m of["theta","qv","u","v"])i[m][f]+=d[m][w]/(4*st)}A0(s,d)}this.mean=i,this.thermalSwing=Math.min(this.map.dx,this.map.dy)>ws?0:3*r}edgeContext(t,e){const{nx:a,ny:o}=this.map,r=t==="west"||t==="east"?o:a,i=l=>{const c=Math.round(l/(st-1)*(r-1));return t==="west"?c*a:t==="east"?c*a+a-1:t==="south"?c:c+(o-1)*a},s=(l,c)=>{if(!l)return null;for(let h=0;h<st*st;h++)c[h]=l[i(h%st)];return c};return{landMask:s(e.landMask,new Float32Array(st*st)),openK:s(e.openK,new Uint16Array(st*st)),soil:s(e.soil,new Float32Array(st*st)),veg:s(e.veg,new Float32Array(st*st)),kind:s(e.kind,new Float32Array(st*st)),waterTemp:s(e.waterTemp,new Float32Array(st*st)),radiation:e.radiation,place:{x:s(this.place.x,new Float32Array(st*st)),y:s(this.place.y,new Float32Array(st*st))},sunHeld:e.sunHeld}}}const Ny={tSfcC:0,tdSfcC:0,cape:0,cin:0,lclM:0,lfcM:0,elM:0,cape0to3:0,parcel:[]},Bu=287.05,Lu=1004,gs=25e5,Gy=461.5,fi=Bu/Lu,no=1e5;function Uy(n,t){return Math.max(0,125*(n-t))}function Wy(n,t){const e=ze(Math.max(180,n)),a=.622*e/Math.max(t-e,1),o=9.81*(1+gs*a/(Bu*Math.max(n,1))),r=Lu+gs*gs*a/(Gy*Math.max(n,1)*Math.max(n,1)),i=o/Math.max(r,1);return Math.min(.0098,Math.max(.002,i))}function $y(n,t,e,a){if(e<1)return no;if(a<=n[0])return t[0];for(let o=1;o<e;o++)if(n[o]>=a){const r=Math.max(n[o]-n[o-1],.001),i=(a-n[o-1])/r;return t[o-1]+(t[o]-t[o-1])*i}return t[e-1]}function Vy(n,t,e,a,o,r,i=!0){if(o<3)return{...Ny};const s=e[0],l=Math.min(a[0],s),c=s-273.15,h=l-273.15,u=Math.min(r*.9,Uy(c,h)),d=hl(h),p=Ae(d,Math.max(t[0],1)),f=s*Math.pow(no/Math.max(t[0],1),fi),y=$y(n,t,o,u);let x=0,w=0,m=0,g=!1,v=0,b=0;const k=[];let M=f*Math.pow(Math.max(y,1)/no,fi),q=u;for(let z=1;z<o;z++){const A=n[z]-n[z-1];if(A<=0)continue;const C=.5*(n[z-1]+n[z]),S=.5*(t[z-1]+t[z]),T=.5*(e[z-1]+e[z]);let j;if(C<u)j=f*Math.pow(Math.max(S,1)/no,fi);else{const F=C-q;if(F>0){const B=Math.max(.0068,Wy(M,S));M-=B*F,q=C}j=M;const _=Ae(ze(Math.max(180,j)),S);p<_*.45&&(j=f*Math.pow(Math.max(S,1)/no,fi))}const E=9.81*((j-T)/Math.max(T,1));i&&k.push({z:C,p:S,T:j,Tenv:T,B:E}),E>0?(g||(g=!0,v=C),b=C,x+=E*A,C<3e3&&(m+=E*A)):!g&&C<u+6e3&&(w+=-E*A)}return{tSfcC:c,tdSfcC:h,cape:Math.max(0,x),cin:Math.max(0,w),lclM:u,lfcM:v,elM:b,cape0to3:Math.max(0,m),parcel:k}}const Hy=15;function Iu(n,t,e){const a=Math.min(n.length,t.length);if(a<1)return{u:0,v:0};const o=x=>{const w=e.levelOf(x);if(w<=0)return{u:n[0],v:t[0]};if(w>=a-1)return{u:n[a-1],v:t[a-1]};const m=w|0,g=w-m;return{u:n[m]*(1-g)+n[m+1]*g,v:t[m]*(1-g)+t[m+1]*g}},r=(x,w)=>{let m=0,g=0,v=0;for(let b=x;b<=w+1e-6;b+=e.even?Math.max(e.dz,100):100){const k=o(b);m+=k.u,g+=k.v,v+=1}return v>0?{u:m/v,v:g/v}:{u:0,v:0}},i=r(0,500),s=r(5500,6e3),l=r(0,6e3),c=s.u-i.u,h=s.v-i.v,u=Math.hypot(c,h),d=o(0),p=o(6e3);if(Math.hypot(p.u-d.u,p.v-d.v)<Hy||u<.001)return l;const y=7.5/u;return{u:l.u+y*h,v:l.v-y*c}}const Xy=20,Jy=5,Yy=6e3,Du=700,vs=.001,Ky=1800,Qy=6,Zy=4e3,tx=420,ex=1.3,nx=240,ax=600,Ou=300,bs=300,ox=60,ix=.25,rx=15,sx=.04,lx=40;function Nu(n,t,e){const a=Iu(n,t,e),o=Iu(n,t.map(h=>-h),e),r={u:o.u,v:-o.v},i={u:(a.u+r.u)/2,v:(a.v+r.v)/2};let s=0;for(let h=0;h+1<n.length&&e.zc[h+1]<=3e3;h++)s+=(n[h+1]-i.u)*(t[h]-i.v)-(n[h]-i.u)*(t[h+1]-i.v);const l=Math.max(-1,Math.min(1,s/100)),c=zt().enableFollowStormGain?Math.max(.2,ct().followStormGain):1;return{u:c*(i.u+l*(a.u-r.u)/2),v:c*(i.v+l*(a.v-r.v)/2)}}function fe(n,t,e,a){const o=n-t;return a?o-e*Math.round(o/e):o}function Gu(n,t){const{nx:e,ny:a,dx:o,dy:r,xExtent:i,yExtent:s,wrap:l}=n,c=o*r,h=new Float32Array(e*a),u=[];for(let y=0;y<h.length;y++){const x=t(y)-Jy;x>0&&(h[y]=x,u.push(y))}u.sort((y,x)=>h[x]-h[y]);const d=y=>({x:(y%e+.5)*o,y:(Math.floor(y/e)+.5)*r}),p=[];for(const y of u){const x=d(y);let w=null,m=Math.max(Yy,2.5*Math.max(o,r));for(const v of p){const b=Math.hypot(fe(x.x,v.px,i,l),fe(x.y,v.py,s,l));b<m&&(w=v,m=b)}w||p.push(w={px:x.x,py:x.y,sx:0,sy:0,s:0,n:0});const g=h[y]*c;w.sx+=g*fe(x.x,w.px,i,l),w.sy+=g*fe(x.y,w.py,s,l),w.s+=g,w.n++}const f=(y,x)=>l?y-x*Math.floor(y/x):y;return p.map(y=>({x:f(y.px+y.sx/y.s,i),y:f(y.py+y.sy/y.s,s),strength:y.s,radius:Math.sqrt(y.n*c/Math.PI)})).sort((y,x)=>x.strength-y.strength)}class Uu{constructor(){P(this,"looked",null);P(this,"tracks",[]);P(this,"aim",null);P(this,"rival",null);P(this,"wind",null)}reset(t=this.wind){this.wind=t,this.looked=null,this.tracks=[],this.aim=null,this.rival=null}due(t){return(this.looked===null||t<this.looked)&&(this.reset(),this.looked=t),t-this.looked>=Xy}centre(){return this.aim&&{...this.aim}}steer(t,e,a,o,r){const i=Math.max(1,t-(this.looked??t));this.looked=t,this.follow(t,i,e,Gu(e,a),o,r);const s={x:r.east+e.xExtent/2,y:r.north+e.yExtent/2};if(this.choose(t,i,e),!this.aim&&!this.wind)return{u:0,v:0};const l=this.aim??{...s,...this.wind};let c=fe(l.x,s.x,e.xExtent,e.wrap),h=fe(l.y,s.y,e.yExtent,e.wrap);const u=Math.min(1,2*bs*rx/Math.max(1,Math.hypot(c,h)));c*=u,h*=u;const d=i/bs,p=(v,b,k)=>d*(v/bs+2*(b-k))/(1+2*d+d*d);let f=p(c,l.u,o.u),y=p(h,l.v,o.v);const x=sx*Math.min(i,60),w=Math.hypot(f,y);w>x&&(f*=x/w,y*=x/w);const m=Math.hypot(o.u+f,o.v+y),g=Math.min(1,lx/Math.max(m,1e-6));return{u:(o.u+f)*g-o.u,v:(o.v+y)*g-o.v}}follow(t,e,a,o,r,i){const{xExtent:s,yExtent:l,wrap:c}=a,h=this.wind?1-Math.exp(-e/Ky):0;for(const y of this.tracks)y.x+=y.u*e,y.y+=y.v*e,this.wind&&(y.u+=(this.wind.u-y.u)*h,y.v+=(this.wind.v-y.v)*h),y.pxx+=e*(2*y.pxv+e*y.pvv)+vs*e**3/3,y.pxv+=e*y.pvv+vs*e*e/2,y.pvv+=vs*e;const u=[];for(const y of this.tracks){const x=Math.max(Zy,2.5*Math.max(a.dx,a.dy),10*e);o.forEach((w,m)=>{const g=fe(w.x+i.east,y.x,s,c),v=fe(w.y+i.north,y.y,l,c),b=Math.hypot(g,v),k=Math.abs(Math.log(w.strength/y.strength));b<x&&u.push({t:y,c:m,dx:g,dy:v,cost:b/x+.15*Math.min(k,3)})})}u.sort((y,x)=>y.cost-x.cost);const d=new Set,p=new Set;for(const y of u){if(d.has(y.c)||p.has(y.t))continue;d.add(y.c),p.add(y.t);const{t:x}=y,w=x.pxx+Du**2,m=x.pxx/w,g=x.pxv/w;x.x+=m*y.dx,x.y+=m*y.dy,x.u+=g*y.dx,x.v+=g*y.dy,x.pvv-=g*x.pxv,x.pxv*=1-m,x.pxx*=1-m,x.strength+=(o[y.c].strength-x.strength)*(1-Math.exp(-e/Ou)),x.seen=t}for(const y of this.tracks)p.has(y)||(y.strength*=Math.exp(-e/Ou));this.tracks=this.tracks.filter(y=>t-y.seen<=Math.min(tx,60+(y.seen-y.born)));const f=this.aim??r;o.forEach((y,x)=>{d.has(x)||this.tracks.length>=60||this.tracks.push({x:y.x+i.east,y:y.y+i.north,u:f.u,v:f.v,pxx:Du**2,pxv:0,pvv:Qy**2,strength:.2*y.strength,born:t,seen:t})})}choose(t,e,a){if(!this.tracks.length){this.aim=null,this.rival=null;return}const{xExtent:o,yExtent:r,wrap:i}=a,s=ix*Math.min(o,r),l=this.tracks.map(w=>w.strength*(t-w.born+60)/(t-w.born+ax)),c=w=>{let m=0,g=0,v=0,b=0,k=0;return this.tracks.forEach((M,q)=>{const z=fe(M.x,w.x,o,i),A=fe(M.y,w.y,r,i),C=l[q]*Math.exp(-(z*z+A*A)/(2*s*s))+1e-9*l[q];m+=C,g+=C*z,v+=C*A,b+=C*M.u,k+=C*M.v}),{all:m,dx:g/m,dy:v/m,u:b/m,v:k/m}},h=w=>{const m={x:w.x,y:w.y};let g=c(m);for(let v=0;v<30&&Math.hypot(g.dx,g.dy)>50;v++)m.x+=g.dx,m.y+=g.dy,g=c(m);return{...m,...g}};let u=this.aim?h(this.aim):null;const d=u,p=this.tracks.map((w,m)=>m).sort((w,m)=>l[m]-l[w]).slice(0,6);for(const w of p){const m=h(this.tracks[w]);(!u||m.all>u.all)&&(u=m)}if(!this.aim||!d||!u){this.aim=u&&{x:u.x,y:u.y,u:u.u,v:u.v},this.rival=null;return}let f=d;u.all<ex*d.all?this.rival=null:(this.rival??(this.rival=t),t-this.rival>=nx&&(f=u,this.rival=null,this.aim={x:u.x,y:u.y,u:u.u,v:u.v}));const y=1-Math.exp(-e/ox),x=this.aim;x.u+=(f.u-x.u)*y,x.v+=(f.v-x.v)*y,x.x+=x.u*e,x.y+=x.v*e,x.x+=fe(f.x,x.x,o,i)*y,x.y+=fe(f.y,x.y,r,i)*y}}const cx=4e3,Wu=20,hx=1.5,ux=4e3,dx=3,$u=1.5,Vu=15,Hu=120,mi=[.5,2],fx=4e3,mx=2.5,px=300;let Xu=!1;function yx(n){Xu=n}function xx(n,t){return!t&&Math.min(n.dx,n.dy)<=cx}class Ju{constructor(){P(this,"storm",null);P(this,"looked",-1/0)}reset(){this.storm=null,this.looked=-1/0}works(t,e){const a=Xu&&xx(t,e);return a||this.reset(),a}due(t){return t<this.looked&&this.reset(),t-this.looked>=Wu}look(t,e,a,o){this.looked=t;const r=Gu(e,a),i=this.storm;if(!i){const y=r[0];y&&(this.storm={x:y.x+o.east,y:y.y+o.north,u:0,v:0,radius:y.radius,at:t,born:t});return}const s=t-i.at,l=i.x+i.u*s,c=i.y+i.v*s,h=Math.max(fx,mx*Math.max(e.dx,e.dy));let u=null;for(const y of r){const x=pi(y.x+o.east-l,e.xExtent,e.wrap),w=pi(y.y+o.north-c,e.yExtent,e.wrap),m=Math.hypot(x,w)/h,g=y.strength*Math.exp(-2*m*m);m<1&&(!u||g>u.worth)&&(u={dx:x,dy:w,radius:y.radius,worth:g})}if(!u){s>px&&(this.storm=null);return}const d=(t-i.born)/Wu,p=Math.max(.3,2/(d+2)),f=Math.max(.04,1/(d+2));i.x=l+p*u.dx,i.y=c+p*u.dy,i.u+=f*u.dx/s,i.v+=f*u.dy/s,i.radius+=.2*(u.radius-i.radius),i.at=t}room(t,e,a){const o=this.storm;if(!o)return null;const r=t-o.at,i=(s,l)=>e.wrap?s-l*Math.floor(s/l):s;return{x:i(o.x+o.u*r-a.east,e.xExtent),y:i(o.y+o.v*r-a.north,e.yExtent),room:Math.max(ux,hx*o.radius,dx*Math.max(e.dx,e.dy))}}}function pi(n,t,e){return e?n-t*Math.round(n/t):n}function Yu(n,t,e){const a=Math.max(0,Math.min(1,(e-n)/(t-n)));return a*a*(3-2*a)}function wx(n,t,e,a,o){const{nx:r,ny:i,nz:s,dx:l,dy:c}=n,h=r*i;for(let u=0;u<i;u++){const d=pi((u+.5)*c-e.y,n.yExtent,n.wrap);for(let p=0;p<r;p++){const f=pi((p+.5)*l-e.x,n.xExtent,n.wrap),y=Yu(e.room,$u*e.room,Math.hypot(f,d));if(y<=0)continue;const x=p+r*u;for(let w=o?o[x]:0;w<s;w++){const m=x+h*w,g=t.w[m],v=y*Yu(mi[0],mi[1],Math.abs(g));if(!(v<=0)){if(g>0){const b=1-1/(1+a/Hu*v);t.theta[m]+=(t.theta0[w]-t.theta[m])*b,t.qv[m]+=(t.qv0[w]-t.qv[m])*b}t.w[m]=g/(1+a/Vu*v)}}}}}const gx=`
/** Share in which a draft counts as another storm: 0 in the room of the one that is allowed. */
fn otherStorm(i: i32, j: i32, ww: f32) -> f32 {
  var e = vec2<f32>((f32(i) + 0.5) * par.dx, (f32(j) + 0.5) * par.dy) - vec2<f32>(par.stormX, par.stormY);
  let side = vec2<f32>(par.nx * par.dx, par.ny * par.dy);
  e = e - side * round(e / side) * par.wrap;
  let room = max(par.stormRoom, 1.0);
  return select(0.0, 1.0, par.stormRoom > 0.0) * smoothstep(room, ${$u.toFixed(2)} * room, length(e)) *
    smoothstep(${mi[0].toFixed(2)}, ${mi[1].toFixed(2)}, abs(ww));
}
const OTHER_SLOW = ${Vu.toFixed(1)};
const OTHER_MIX = ${Hu.toFixed(1)};
`,re=130;function Ku(n){const{nz:t,h:e,hw:a,zc:o}=n.lv,r=new Float32Array(4*re);for(let i=0;i<=t;i++){const s=Math.min(i,t-1);r.set([e[s],1/e[s],1/a[i],i<t?o[i]:n.zTop],4*i)}return r}function vx(n,t,e){const a=hr(n.lv,t,e,n.dx,n.dy),o=hr(n.lv,t,e,2*n.dx,2*n.dy),r=new Float32Array(4*re);for(let i=0;i<n.nz;i++)r.set([a.inv[i],a.up[i],o.inv[i],o.up[i]],4*i);return r}function bx(n){const t=ce(n.nx,n.ny,n.nz,n.lv),e=new Float32Array(4*re);for(let a=0;a<t.nz;a++)if(n.lv.even){const o=Math.min(n.nz-1,a*t.sz);e.set([o,0,o,Math.min(n.nz,o+t.sz)],4*a)}else{const o=mr(n.lv,t.nz,a);e.set([o.lo,o.up,o.from,o.to],4*a)}return e}const pt=`
struct Params {
  nx: f32, ny: f32, nz: f32,
  dx: f32, dy: f32, dz: f32,
  invDx: f32, invDy: f32, invDz: f32,
  dt: f32, invDt: f32, g: f32,
  nxPlus1: f32, nyPlus1: f32, nzPlus1: f32,
  nxny: f32,
  corA: f32, corB: f32, sponge: f32, qvFloor: f32,
  profileRate: f32, sunFrac: f32, nuMom: f32, rim: f32,
  kFloor: f32, coldPool: f32, nuH: f32, nuV: f32,
  _pad0: f32, _pad1: f32, _pad2: f32, _pad3: f32,
  autoc: f32, qcrit: f32, accr: f32, evapRain: f32, rainFall: f32,
  swing: f32,
  iceNuc: f32, iceAuto: f32, iceGate: f32, riming: f32,
  snowAuto: f32, snowGate: f32, hail: f32, melting: f32,
  // 1 when opposite sides of the map are joined.
  wrap: f32,
  // Width in cells of the calm strip along open edges, 0 without one.
  calm: f32,
  // 1 when all layers are equally thick, first layer of the calming under the lid, height of the lid.
  even: f32, sponge0: f32, zTop: f32,
  // Coarser clear air, see clearAirParams().
  block: f32, settle: f32, coarseFrom: f32,
  seeCloud: f32, seeLift: f32, seeHeat: f32, underCloud: f32, margin: f32, depth: f32,
  // Painted hills, see terrainParams().
  lift: f32, waves: f32, decay: f32, follow: f32, slopeWind: f32, buried: f32, _h0: f32, _h1: f32,
  // Single-cell mode: middle of the storm that may grow and its room, m. No room: no such storm.
  stormX: f32, stormY: f32, stormRoom: f32, _s0: f32,
  // Per layer: thickness, 1 / thickness, 1 / distance to the layer below, height of the middle.
  lev: array<vec4<f32>, ${re}>,
  // Column solve of the pressure, see pressureTable().
  line: array<vec4<f32>, ${re}>,
};
@group(0) @binding(0) var<uniform> par: Params;

// Index in a row of n cells that may lie past the edge, as nearIdx() on the CPU.
// No % here: Intel's Windows driver runs kernels that use it wrongly.
fn nearCell(i: i32, n: i32) -> i32 {
  let side = i32(par.wrap) * n;
  return clamp(i + select(0, side, i < 0) - select(0, side, i >= n), 0, n - 1);
}
`,Mx=`
${pt}
@group(1) @binding(0) var<storage, read> theta: array<f32>;
@group(1) @binding(1) var<storage, read> qv: array<f32>;
@group(1) @binding(2) var<storage, read> qc: array<f32>;
@group(1) @binding(3) var<storage, read> qr: array<f32>;
@group(1) @binding(4) var<storage, read_write> warm: array<vec4<f32>>;

@compute @workgroup_size(256, 1, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>, @builtin(num_workgroups) groups: vec3<u32>) {
  let i = i32(id.x + 256u * groups.x * id.y);
  let n = i32(arrayLength(&warm));
  if (i >= n) { return; }
  warm[i] = vec4<f32>(theta[i], qv[i], qc[i], qr[i]);
}
`,kx=`
${pt}
@group(1) @binding(0) var<storage, read> warm: array<vec4<f32>>;
@group(1) @binding(1) var<storage, read_write> theta: array<f32>;
@group(1) @binding(2) var<storage, read_write> qv: array<f32>;
@group(1) @binding(3) var<storage, read_write> qc: array<f32>;
@group(1) @binding(4) var<storage, read_write> qr: array<f32>;

@compute @workgroup_size(256, 1, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>, @builtin(num_workgroups) groups: vec3<u32>) {
  let i = i32(id.x + 256u * groups.x * id.y);
  let n = i32(arrayLength(&warm));
  if (i >= n) { return; }
  let w = warm[i];
  theta[i] = w.x;
  qv[i] = w.y;
  qc[i] = w.z;
  qr[i] = w.w;
}
`,qx=`
${pt}
@group(1) @binding(0) var<storage, read> qi: array<f32>;
@group(1) @binding(1) var<storage, read> qs: array<f32>;
@group(1) @binding(2) var<storage, read> qg: array<f32>;
@group(1) @binding(3) var<storage, read> qh: array<f32>;
@group(1) @binding(4) var<storage, read_write> cold: array<vec4<f32>>;

@compute @workgroup_size(256, 1, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>, @builtin(num_workgroups) groups: vec3<u32>) {
  let i = i32(id.x + 256u * groups.x * id.y);
  let n = i32(arrayLength(&cold));
  if (i >= n) { return; }
  cold[i] = vec4<f32>(qi[i], qs[i], qg[i], qh[i]);
}
`,zx=`
${pt}
@group(1) @binding(0) var<storage, read> cold: array<vec4<f32>>;
@group(1) @binding(1) var<storage, read_write> qi: array<f32>;
@group(1) @binding(2) var<storage, read_write> qs: array<f32>;
@group(1) @binding(3) var<storage, read_write> qg: array<f32>;
@group(1) @binding(4) var<storage, read_write> qh: array<f32>;

@compute @workgroup_size(256, 1, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>, @builtin(num_workgroups) groups: vec3<u32>) {
  let i = i32(id.x + 256u * groups.x * id.y);
  let n = i32(arrayLength(&cold));
  if (i >= n) { return; }
  let c = cold[i];
  qi[i] = c.x;
  qs[i] = c.y;
  qg[i] = c.z;
  qh[i] = c.w;
}
`,Ax=`
struct Params {
  nx: f32, ny: f32, nz: f32,
  dx: f32, dy: f32, dz: f32,
  invDx: f32, invDy: f32, invDz: f32,
  dt: f32, invDt: f32, g: f32,
  nxPlus1: f32, nyPlus1: f32, nzPlus1: f32,
  nxny: f32,
};
@group(0) @binding(0) var<uniform> par: Params;
@group(1) @binding(0) var<storage, read> p0: array<f32>;
@group(1) @binding(1) var<storage, read> exner: array<f32>;
@group(1) @binding(2) var<storage, read_write> warm: array<vec4<f32>>;
${jt(3)}
fn esat(T: f32) -> f32 {
  let Tc = T - 273.15;
  return 611.2 * exp(17.67 * Tc / (Tc + 243.5));
}
fn mixr(e: f32, p: f32) -> f32 {
  return 0.622 * e / max(1.0, p - e);
}

@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  if (i >= nx || j >= ny) { return; }
  let LV = 2.5e6;
  let CP = 1004.0;
  for (var k: i32 = floorAt(i + nx * j); k < nz; k = k + 1) {
    let idc = i + nx * (j + ny * k);
    let air = warm[idc];
    var th = air.x;
    var q = max(0.0, air.y);
    var c = max(0.0, air.z);
    let p = p0[k];
    let ex = exner[k];
    let T = th * ex;
    let qs = max(1e-6, mixr(esat(T), p));
    let excess = q - qs;
    if (excess > 0.0) {
      if (!(c < 1e-6 && excess < 0.003 * qs)) {
        let dqs_dT = (qs * LV) / (461.5 * max(T, 1.0) * max(T, 1.0));
        let dT_dq = (LV / CP) * (th / max(T, 1.0)) * ex;
        let denom = max(0.2, 1.0 + dqs_dT * dT_dq);
        var cond = excess / denom;
        if (c < 1e-5) { cond = cond * min(1.0, max(par.dt, 0.0) / 12.0); }
        q = q - cond;
        c = c + cond;
        th = th + (LV / CP) * cond * (th / max(T, 1.0));
      }
    } else if (c > 0.0) {
      var evap = min(c, -excess);
      q = q + evap;
      c = c - evap;
      th = th - (LV / CP) * evap * (th / max(T, 1.0));
    }
    warm[idc] = vec4<f32>(th, max(0.0, q), max(0.0, c), air.w);
  }
}
`,Sx=`
${pt}
@group(1) @binding(0) var<storage, read> p0: array<f32>;
@group(1) @binding(1) var<storage, read> exner: array<f32>;
@group(1) @binding(2) var<storage, read> rho0: array<f32>;
@group(1) @binding(3) var<storage, read_write> warm: array<vec4<f32>>;
${jt(4)}
fn esat(T: f32) -> f32 {
  let Tc = T - 273.15;
  return 611.2 * exp(17.67 * Tc / (Tc + 243.5));
}
fn mixr(e: f32, p: f32) -> f32 {
  return 0.622 * e / max(1.0, p - e);
}

@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  if (i >= nx || j >= ny) { return; }
  let dt = par.dt;
  let autoc = par.autoc;
  let qcrit = par.qcrit;
  let accr = par.accr;
  let evapRain = par.evapRain;
  let LV = 2.5e6;
  let CP = 1004.0;
  let ground = floorAt(i + nx * j);
  for (var k: i32 = ground; k < nz; k = k + 1) {
    let idc = i + nx * (j + ny * k);
    let air = warm[idc];
    var q = max(0.0, air.y);
    var c = max(0.0, air.z);
    var r = max(0.0, air.w);
    var th = air.x;
    if (c < 1e-10 && r < 1e-10) { continue; }
    let p = p0[k];
    let ex = exner[k];
    let T = th * ex;
    let qs = max(1e-6, mixr(esat(T), p));
    if (c > qcrit) {
      let autoAmt = min(c - qcrit * 0.5, autoc * dt * (c - qcrit));
      if (autoAmt > 0.0) {
        c = c - autoAmt;
        r = r + autoAmt;
      }
    }
    if (c > 0.0 && r > 0.0) {
      let ac = min(c, accr * c * pow(r, 0.875) * dt);
      c = c - ac;
      r = r + ac;
    }
    if (r > 0.0 && q < qs) {
      // Klemp-Wilhelmson bulk evaporation (matches Microphysics.ts).
      let rhoK = rho0[k];
      let rhoCgs = 1e-3 * rhoK;
      let rq = max(1e-12, rhoCgs * r);
      let vent = 1.6 + 124.9 * pow(rq, 0.2046);
      let evRate = ((1.0 - q / qs) * vent * pow(rq, 0.525)) / (rhoCgs * (5.4e5 + 2.55e8 / (p * qs)));
      var ev = min(min(r, qs - q), evRate * evapRain * dt);
      // Evaporation cools the air, which then holds less (saturatedEvapLimit).
      let cooled = mixr(esat(T - (LV / CP) * ev), p);
      if (q + ev > cooled) { ev = clamp(cooled - q, 0.0, ev); }
      r = r - ev;
      q = q + ev;
      th = th - (LV / CP) * ev * (th / max(T, 1.0));
    }
    warm[idc] = vec4<f32>(th, max(0.0, q), max(0.0, c), max(0.0, r));
  }
  if (par.even < 0.5) {
    // Layer by layer from the top, as fallThrough() on the CPU. What leaves the lowest is what precipGround lands.
    var coming = 0.0;
    var above = 0.0;
    for (var k: i32 = nz - 1; k >= ground; k = k - 1) {
      let idc = i + nx * (j + ny * k);
      let r = max(0.0, warm[idc].w);
      if (r <= 0.0 && coming <= 0.0) { continue; }
      let rho = rho0[k];
      let vt = 36.34 * par.rainFall * pow(1e-3 * max(rho * r, above) + 1e-15, 0.1364) * sqrt(1.2 / rho);
      let all = r * rho * par.lev[k].x + coming;
      let left = all / (1.0 + vt * dt * par.lev[k].y);
      above = left * par.lev[k].y;
      warm[idc].w = above / rho;
      coming = max(0.0, all - left);
    }
    return;
  }
  // Bottom-up multi-cell fall: flux lands in lower cells that were already
  // processed, so a parcel falls once per step (top-down made it fall again in
  // each cell it reached). No minimum fall: a slow shaft still has to move.
  for (var kFall: i32 = ground; kFall < nz; kFall = kFall + 1) {
    let idc = i + nx * (j + ny * kFall);
    var r = max(0.0, warm[idc].w);
    if (r < 1e-9) { continue; }
    let rho = rho0[kFall];
    let vt = 36.34 * par.rainFall * pow(1e-3 * rho * r, 0.1364) * sqrt(1.2 / rho);
    let fall = min(48.0, vt * dt / max(par.dz, 1.0));
    let kDest = f32(kFall) - fall;
    warm[idc].w = 0.0;
    if (kFall == ground) {
      // Lowest cell: rain leaves through the ground at vt/dz instead of piling up
      // there forever. What is left is what precipGround reads as the surface rate.
      warm[idc].w = r * (1.0 - min(1.0, fall));
    } else if (kDest <= f32(ground)) {
      // Falls through to the ground this step: lands in the lowest cell.
      let lowest = i + nx * (j + ny * ground);
      warm[lowest].w = warm[lowest].w + r * rho / rho0[ground];
    } else {
      let k0 = i32(floor(kDest));
      let k1 = min(nz - 1, k0 + 1);
      let fz = kDest - f32(k0);
      let id0 = i + nx * (j + ny * k0);
      // Same mass in denser air is a smaller ratio.
      warm[id0].w = warm[id0].w + r * (1.0 - fz) * rho / rho0[k0];
      if (k1 != k0) {
        let id1 = i + nx * (j + ny * k1);
        warm[id1].w = warm[id1].w + r * fz * rho / rho0[k1];
      }
    }
  }
}
`,Cx=`
struct PackParams {
  nx: f32, ny: f32, nz: f32,
  dnx: f32, dny: f32, dnz: f32,
  sx: f32, sy: f32, sz: f32,
  _pad0: f32, _pad1: f32, _pad2: f32,
  _pad3: f32, _pad4: f32, _pad5: f32, _pad6: f32,
  // What each slice shows, see sliceTable().
  rows: array<vec4<f32>, ${re}>,
};
@group(0) @binding(0) var<uniform> par: PackParams;
@group(1) @binding(0) var<storage, read> qc: array<f32>;
@group(1) @binding(1) var<storage, read> qr: array<f32>;
@group(1) @binding(2) var<storage, read> qi: array<f32>;
@group(1) @binding(3) var<storage, read> qs: array<f32>;
@group(1) @binding(4) var<storage, read> qg: array<f32>;
@group(1) @binding(5) var<storage, read> qh: array<f32>;
@group(1) @binding(6) var<storage, read_write> outPack: array<u32>;
${jt(7)}
fn cloudOp(c: f32) -> f32 {
  // Match FluidSolver.packVolumeRGBA (MeteoLAB-style opacity).
  if (c > 2.5e-5) { return 1.0 - exp(-(c - 2.5e-5) / 6e-4); }
  return 0.0;
}
fn byte01(v: f32) -> u32 {
  if (v <= 0.0) { return 0u; }
  let x = v * 255.0;
  if (x >= 255.0) { return 255u; }
  return u32(x);
}
/** Cells inside a hill repeat the lowest open one, so the picture does not fade out at the slope. */
fn openCell(ij: i32, k: i32) -> i32 {
  return ij + i32(par.nx) * i32(par.ny) * max(k, floorAt(ij));
}
/** Strongest of a patch of one layer, each channel 0..1 as it is drawn. */
fn patchOf(k: i32, i0: i32, i1: i32, j0: i32, j1: i32) -> vec4<f32> {
  var best = vec4<f32>(0.0);
  for (var jj = j0; jj < j1; jj = jj + 1) {
    for (var ii = i0; ii < i1; ii = ii + 1) {
      let cid = openCell(ii + i32(par.nx) * jj, k);
      var snow = 0.0;
      if (qs[cid] > 1e-8) { snow = min(1.0, pow(qs[cid] / 0.00015, 0.55)); }
      let cold = min(1.0, cloudOp(0.25 * qi[cid]) + snow * 0.85 + cloudOp(0.2 * qg[cid]));
      best = max(best, vec4<f32>(cloudOp(qc[cid]), cold, qr[cid], qh[cid]));
    }
  }
  let fall = pow(max(best.zw, vec2<f32>(1e-12)) / vec2<f32>(0.0015, 0.0008), vec2<f32>(0.65));
  return min(vec4<f32>(best.xy, fall), vec4<f32>(1.0));
}

@compute @workgroup_size(256, 1, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let dnx = i32(par.dnx);
  let dny = i32(par.dny);
  let dnz = i32(par.dnz);
  let linear = i32(id.x);
  let nDisp = dnx * dny * dnz;
  if (linear >= nDisp) { return; }
  let di = linear % dnx;
  let dj = (linear / dnx) % dny;
  let dk = linear / (dnx * dny);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  let sx = max(i32(par.sx), 1);
  let sy = max(i32(par.sy), 1);
  let i0 = min(nx - 1, di * sx);
  let i1 = min(nx, i0 + sx);
  let j0 = min(ny - 1, dj * sy);
  let j1 = min(ny, j0 + sy);
  let slice = par.rows[dk];
  var best = vec4<f32>(0.0);
  if (slice.y > 0.0) {
    let lo = i32(slice.x);
    best = mix(patchOf(lo, i0, i1, j0, j1), patchOf(min(lo + 1, nz - 1), i0, i1, j0, j1), slice.y);
  }
  for (var kk = i32(slice.z); kk < i32(slice.w); kk = kk + 1) {
    best = max(best, patchOf(kk, i0, i1, j0, j1));
  }
  let row = dk + dnz * (dny - 1 - dj);
  let o = di + dnx * row;
  let r = byte01(best.x);
  let g = byte01(best.y);
  let b = byte01(best.z);
  let a = byte01(best.w);
  outPack[o] = r | (g << 8u) | (b << 16u) | (a << 24u);
}
`,jx=`
struct Params {
  nx: f32, ny: f32, nz: f32,
  dx: f32, dy: f32, dz: f32,
  invDx: f32, invDy: f32, invDz: f32,
  dt: f32, invDt: f32, g: f32,
  nxPlus1: f32, nyPlus1: f32, nzPlus1: f32,
  nxny: f32,
};
@group(0) @binding(0) var<uniform> par: Params;
@group(1) @binding(0) var<storage, read> qc: array<f32>;
@group(1) @binding(1) var<storage, read> qr: array<f32>;
@group(1) @binding(2) var<storage, read> qi: array<f32>;
@group(1) @binding(3) var<storage, read> qs: array<f32>;
@group(1) @binding(4) var<storage, read> qg: array<f32>;
@group(1) @binding(5) var<storage, read> qh: array<f32>;
@group(1) @binding(6) var<storage, read_write> colOut: array<vec4<f32>>;

@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  if (i >= nx || j >= ny) { return; }
  var cloudMax = 0.0;
  var rainMax = 0.0;
  var mass = 0.0;
  for (var k: i32 = 0; k < nz; k = k + 1) {
    let cid = i + nx * (j + ny * k);
    let cold = qi[cid] + qs[cid] + qg[cid] + qh[cid];
    let cloud = qc[cid] + cold;
    if (cloud > cloudMax) { cloudMax = cloud; }
    if (qr[cid] > rainMax) { rainMax = qr[cid]; }
    mass = mass + cloud + qr[cid];
  }
  colOut[i + j * nx] = vec4<f32>(cloudMax, rainMax, mass, rainMax);
}
`,Tx=`
${pt}
@group(1) @binding(0) var<storage, read_write> w: array<f32>;
${jt(1)}
@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  if (i >= nx || j >= ny) { return; }
  // Over sloping land the wind that follows the ground stays.
  let sloping = land[2 * (i + nx * j)].z > 1e-3;
  if (!sloping) { w[i + nx * j] = 0.0; }
  w[i + nx * (j + ny * nz)] = 0.0;
}
`,Px=`
${pt}
@group(1) @binding(0) var<storage, read> u: array<f32>;
@group(1) @binding(1) var<storage, read> v: array<f32>;
@group(1) @binding(2) var<storage, read> w: array<f32>;
@group(1) @binding(3) var<storage, read_write> colWind: array<vec4<f32>>;

@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  if (i >= nx || j >= ny) { return; }
  let nu = i32(par.nxPlus1);
  let nv = i32(par.nyPlus1);
  var mu = 0.0;
  var mv = 0.0;
  var mw = 0.0;
  var up = 0.0;
  for (var k: i32 = 0; k < nz; k = k + 1) {
    up = max(up, w[i + nx * (j + ny * k)]);
    mu = max(mu, abs(u[i + nu * (j + ny * k)]));
    mu = max(mu, abs(u[(i + 1) + nu * (j + ny * k)]));
    mv = max(mv, abs(v[i + nx * (j + nv * k)]));
    mv = max(mv, abs(v[i + nx * ((j + 1) + nv * k)]));
    // m/s, or with unequal layers how many layers the air crosses in a second.
    let per = select(min(par.lev[k].x, par.lev[max(k - 1, 0)].x), 1.0, par.even > 0.5);
    mw = max(mw, min(abs(w[i + nx * (j + ny * k)]), 120.0) / per);
  }
  colWind[i + j * nx] = vec4<f32>(mu, mv, mw, up);
}
`,Fx=`
${pt}
@group(1) @binding(0) var<storage, read> warm: array<vec4<f32>>;
${jt(1)}
@group(1) @binding(2) var<storage, read_write> low: array<vec2<f32>>;

@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let c = i32(id.x) + i32(par.nx) * i32(id.y);
  if (i32(id.x) >= i32(par.nx) || i32(id.y) >= i32(par.ny)) { return; }
  let nz = i32(par.nz);
  let k0 = min(nz - 1, floorAt(c));
  let ground = par.lev[k0].w - 0.5 * par.lev[k0].x;
  var sum = warm[c + k0 * i32(par.nxny)].xy;
  var n = 1.0;
  for (var k: i32 = k0 + 1; k < nz; k = k + 1) {
    if (par.lev[k].w - ground >= ${Ol.toFixed(1)}) { break; }
    sum = sum + warm[c + k * i32(par.nxny)].xy;
    n = n + 1.0;
  }
  low[c] = sum / n;
}
`,Ex=`
${pt}
// Coriolis acts on the departure from the balanced reference wind
// (uBal / vBal): the geostrophic flow held by the large-scale pressure field.
@group(1) @binding(0) var<storage, read> u: array<f32>;
@group(1) @binding(1) var<storage, read> v: array<f32>;
@group(1) @binding(2) var<storage, read> uBal: array<f32>;
@group(1) @binding(3) var<storage, read> vBal: array<f32>;
// Each component reads the other, so the results need their own buffers.
@group(1) @binding(4) var<storage, read_write> uOut: array<f32>;
@group(1) @binding(5) var<storage, read_write> vOut: array<f32>;
${jt(6)}
@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let k = i32(id.z);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  if (k >= nz) { return; }
  let a = par.corA;
  let b = par.corB;
  let nu = i32(par.nxPlus1);
  let nv = i32(par.nyPlus1);
  if (i <= nx && j < ny) {
    let uid = i + nu * (j + ny * k);
    let iC = nearCell(i, nx);
    let iW = nearCell(i - 1, nx);
    let v00 = iC + nx * (j + nv * k);
    let v01 = iC + nx * ((j + 1) + nv * k);
    let v10 = iW + nx * (j + nv * k);
    let v11 = iW + nx * ((j + 1) + nv * k);
    let vHere = 0.25 * (
      (v[v00] - vBal[v00]) + (v[v01] - vBal[v01]) +
      (v[v10] - vBal[v10]) + (v[v11] - vBal[v11])
    );
    let up = u[uid] - uBal[uid];
    uOut[uid] = select(uBal[uid] + a * up - b * vHere, u[uid], k < max(floorAt(iC + nx * j), floorAt(iW + nx * j)));
  }
  if (i < nx && j <= ny) {
    let vid = i + nx * (j + nv * k);
    let jC = nearCell(j, ny);
    let jS = nearCell(j - 1, ny);
    let u00 = i + nu * (jC + ny * k);
    let u01 = (i + 1) + nu * (jC + ny * k);
    let u10 = i + nu * (jS + ny * k);
    let u11 = (i + 1) + nu * (jS + ny * k);
    let uHere = 0.25 * (
      (u[u00] - uBal[u00]) + (u[u01] - uBal[u01]) +
      (u[u10] - uBal[u10]) + (u[u11] - uBal[u11])
    );
    let vp = v[vid] - vBal[vid];
    vOut[vid] = select(vBal[vid] + b * uHere + a * vp, v[vid], k < max(floorAt(i + nx * jC), floorAt(i + nx * jS)));
  }
}
`,_x=`
${pt}
@group(1) @binding(0) var<storage, read_write> u: array<f32>;
@group(1) @binding(1) var<storage, read_write> v: array<f32>;

@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let a = i32(id.x);
  let k = i32(id.y);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  if (k >= i32(par.nz)) { return; }
  if (a < ny) {
    let row = (nx + 1) * (a + ny * k);
    u[row + nx] = u[row];
  }
  if (a < nx) {
    let col = a + nx * (ny + 1) * k;
    v[col + nx * ny] = v[col];
  }
}
`,Rx=`
${pt}
@group(1) @binding(0) var<storage, read_write> u: array<f32>;
@group(1) @binding(1) var<storage, read_write> v: array<f32>;
@group(1) @binding(2) var<storage, read_write> uBal: array<f32>;
@group(1) @binding(3) var<storage, read_write> vBal: array<f32>;

@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let k = i32(id.z);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  if (k >= i32(par.nz)) { return; }
  if (i <= nx && j < ny) {
    let at = i + (nx + 1) * (j + ny * k);
    u[at] = u[at] - par.corA;
    uBal[at] = uBal[at] - par.corA;
  }
  if (i < nx && j <= ny) {
    let at = i + nx * (j + (ny + 1) * k);
    v[at] = v[at] - par.corB;
    vBal[at] = vBal[at] - par.corB;
  }
}
`,Bx=`
${pt}
@group(1) @binding(0) var<storage, read_write> u: array<f32>;
@group(1) @binding(1) var<storage, read_write> v: array<f32>;
@group(1) @binding(2) var<storage, read_write> w: array<f32>;
@group(1) @binding(3) var<storage, read_write> warm: array<vec4<f32>>;
@group(1) @binding(4) var<storage, read> colThermo: array<vec4<f32>>;
@group(1) @binding(5) var<storage, read> u0: array<f32>;
@group(1) @binding(6) var<storage, read> v0: array<f32>;

${_y}
${gx}
/** Share the layer under the lid takes out of level k in one step. */
fn lidDamp(k: i32) -> f32 {
  let kSponge = i32(par.sponge0);
  let base = par.lev[kSponge].w;
  let t = (par.lev[max(k, 0)].w - base) / max(1.0, par.lev[i32(par.nz) - 1].w - base);
  let damp = 1.0 - exp(-0.05 * t * t * par.dt * max(par.sponge, 0.0));
  return select(0.0, damp, k >= kSponge);
}

@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let k = i32(id.z);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  if (i >= nx || j >= ny || k >= nz) { return; }
  let sponge = max(par.sponge, 0.0);
  let dt = par.dt;
  let nu = i32(par.nxPlus1);
  let nv = i32(par.nyPlus1);
  let kSponge = i32(par.sponge0);
  if (k >= kSponge) {
    let damp = lidDamp(k);
    let cid = i + nx * (j + ny * k);
    var air = warm[cid];
    air.x = air.x + (colThermo[k].w - air.x) * damp * 0.5;
    air.y = max(0.0, air.y + (colThermo[k + nz].x - air.y) * damp * 0.5);
    warm[cid] = air;
    u[i + nu * (j + ny * k)] = u[i + nu * (j + ny * k)] + (u0[k] - u[i + nu * (j + ny * k)]) * damp;
    if (i == nx - 1) {
      u[nx + nu * (j + ny * k)] = u[nx + nu * (j + ny * k)] + (u0[k] - u[nx + nu * (j + ny * k)]) * damp;
    }
    v[i + nx * (j + nv * k)] = v[i + nx * (j + nv * k)] + (v0[k] - v[i + nx * (j + nv * k)]) * damp;
    if (j == ny - 1) {
      v[i + nx * (ny + nv * k)] = v[i + nx * (ny + nv * k)] + (v0[k] - v[i + nx * (ny + nv * k)]) * damp;
    }
  }
  // A face of w lies between two cells, and both damp it, as on the CPU. Each
  // cell writes only the face below it: when two cells wrote the same face at
  // once, one of the two dampings was lost at random. The lids hold the top face.
  let wid = i + nx * (j + ny * k);
  var ww = w[wid];
  if (k > kSponge) { ww = ww * (1.0 - lidDamp(k - 1)); }
  if (k >= kSponge) { ww = ww * (1.0 - lidDamp(k)); }
  let rim = i32(par.rim);
  let di = min(i, nx - 1 - i);
  let dj = min(j, ny - 1 - j);
  let dEdge = min(di, dj);
  if (dEdge < rim && par.wrap < 0.5) {
    let t = 1.0 - f32(dEdge) / max(1.0, f32(rim));
    let damp = min(0.45, 0.06 * t * t * dt * sponge);
    ww = ww * (1.0 - damp);
    if (k > 0) { ww = ww * (1.0 - damp); }
  }
  ww = calmEdge(ww, dEdge);
  // As holdToOneStorm() on the CPU.
  // No branches here, though it mostly changes nothing: with the write to warm inside an if, an Intel driver got the
  // whole kernel wrong, a little differently on each run, even with the mode switched off.
  let other = otherStorm(i, j, ww);
  let part = select(0.0, 1.0 - 1.0 / (1.0 + dt / OTHER_MIX * other), ww > 0.0);
  let was = warm[wid];
  warm[wid] = vec4<f32>(was.x + (colThermo[k].w - was.x) * part, was.y + (colThermo[k + nz].x - was.y) * part, was.z, was.w);
  ww = ww / (1.0 + dt / OTHER_SLOW * other);
  w[wid] = ww;
}
`,Lx=`
${pt}
@group(1) @binding(0) var<storage, read_write> warm: array<vec4<f32>>;
@group(1) @binding(1) var<storage, read> cold: array<vec4<f32>>;
@group(1) @binding(2) var<storage, read> colThermo: array<vec4<f32>>;

fn esat(T: f32) -> f32 {
  let Tc = T - 273.15;
  return 611.2 * exp(17.67 * Tc / (Tc + 243.5));
}
fn mixr(e: f32, p: f32) -> f32 {
  return 0.622 * e / max(1.0, p - e);
}

@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let k = i32(id.z);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  if (i >= nx || j >= ny || k >= nz) { return; }
  let cid = i + nx * (j + ny * k);
  var ww = warm[cid];
  let cld = cold[cid];
  let thermo = colThermo[k];
  let T = ww.x * thermo.y;
  let qs = max(1e-6, mixr(esat(T), thermo.x));
  let ceiling = colThermo[k + nz].w;
  if (ww.y > qs * ceiling) { ww.y = qs * ceiling; }
  let hydro = ww.z + ww.w + cld.x + cld.y + cld.z + cld.w;
  let qFloor = select(0.0, max(1e-6, colThermo[k + nz].x * par.qvFloor), k <= i32(par.kFloor));
  if (qFloor > 0.0 && hydro < 5e-4 && ww.y < qFloor) { ww.y = qFloor; }
  ww.y = max(0.0, ww.y);
  warm[cid] = ww;
}
`,Ix=`
${pt}
@group(1) @binding(0) var<storage, read_write> warm: array<vec4<f32>>;
@group(1) @binding(1) var<storage, read> cold: array<vec4<f32>>;
@group(1) @binding(2) var<storage, read> w: array<f32>;
@group(1) @binding(3) var<storage, read> colThermo: array<vec4<f32>>;

fn esat(T: f32) -> f32 {
  let Tc = T - 273.15;
  return 611.2 * exp(17.67 * Tc / (Tc + 243.5));
}
fn mixr(e: f32, p: f32) -> f32 {
  return 0.622 * e / max(1.0, p - e);
}

@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let k = i32(id.z);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  if (i >= nx || j >= ny || k >= nz) { return; }
  let cid = i + nx * (j + ny * k);
  var ww = warm[cid];
  let cld = cold[cid];
  let hydro = ww.z + ww.w + cld.x + cld.y + cld.z + cld.w;
  if (hydro > 1e-5) { return; }
  let wAbs = abs(w[i + nx * (j + ny * k)]);
  if (wAbs > 1.0) { return; }
  let z = par.lev[k].w;
  let zFrac = z / par.zTop;
  var rate = par.profileRate * (0.35 + 1.1 * zFrac * zFrac);
  if (z < 2500.0) { rate = rate * 0.2; }
  if (rate < 1e-9) { return; }
  let th0 = colThermo[k].w;
  let qv0 = colThermo[k + nz].x;
  let dTh = th0 - ww.x;
  if (z < 3000.0) {
    if (dTh > 0.15) { ww.x = ww.x + dTh * rate; }
  } else if (abs(dTh) > 0.1) {
    ww.x = ww.x + dTh * rate;
  }
  let T = ww.x * colThermo[k].y;
  let qsLoc = max(1e-6, mixr(esat(T), colThermo[k].x));
  if (ww.y < qv0 * 0.85 && ww.y < 0.75 * qsLoc) {
    let edgeAim = min(qv0, 0.8 * qsLoc);
    ww.y = ww.y + (edgeAim - ww.y) * rate;
  }
  ww.y = max(0.0, ww.y);
  warm[cid] = ww;
}
`,Dx=`
${pt}
@group(1) @binding(0) var<storage, read> warm: array<vec4<f32>>;
@group(1) @binding(1) var<storage, read_write> warmOut: array<vec4<f32>>;
@group(1) @binding(2) var<storage, read> u: array<f32>;
@group(1) @binding(3) var<storage, read> v: array<f32>;
@group(1) @binding(4) var<storage, read> w: array<f32>;
${jt(5)}
@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let k = i32(id.z);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  if (i >= nx || j >= ny || k >= nz) { return; }
  let nxy = nx * ny;
  let cid = i + nx * j + nxy * k;
  let uid = i + (nx + 1) * (j + ny * k);
  let vid = i + nx * (j + (ny + 1) * k);
  let du = (u[uid + 1] - u[uid]) * par.invDx;
  let dv = (v[vid + nx] - v[vid]) * par.invDy;
  let dw = (w[cid + nxy] - w[cid]) * par.lev[k].y;
  let strain = sqrt(2.0 * (du * du + dv * dv + dw * dw) + 1e-12);
  let dMin = min(par.dx, par.dy);
  let cap = ${Zr} * dMin * dMin / max(par.dt, 1e-3);
  let kh = min(cap, par.nuH * strain) / ${ai.toFixed(1)};
  // Thin layers hold smaller eddies.
  let thin = min(1.0, par.lev[k].x * par.invDz);
  let kv = thin * thin * min(cap, par.nuV * strain) / ${ai.toFixed(1)};
  let c = warm[cid];
  let west = warm[cid - i + nearCell(i - 1, nx)].xy;
  let east = warm[cid - i + nearCell(i + 1, nx)].xy;
  let south = warm[cid + nx * (nearCell(j - 1, ny) - j)].xy;
  let north = warm[cid + nx * (nearCell(j + 1, ny) - j)].xy;
  let below = warm[select(cid, cid - nxy, k > 0)].xy;
  let above = warm[select(cid, cid + nxy, k < nz - 1)].xy;
  // Differences, not sums, so f32 keeps its digits.
  let flux =
    kh * par.invDx * par.invDx * ((east - c.xy) - (c.xy - west)) +
    kh * par.invDy * par.invDy * ((north - c.xy) - (c.xy - south)) +
    kv * par.lev[k].y * ((above - c.xy) * par.lev[k + 1].z - (c.xy - below) * par.lev[k].z);
  let mixed = c.xy + flux * par.dt;
  warmOut[cid] = select(vec4<f32>(mixed.x, max(0.0, mixed.y), c.z, c.w), c, k < floorAt(i + nx * j));
}
`,Ms=n=>`vec3<f32>(${n.slice(1,4).map(t=>t.toFixed(1)).join(", ")})`,Ox=`
${pt}
@group(1) @binding(0) var<storage, read> theta: array<f32>;
@group(1) @binding(1) var<storage, read> qr: array<f32>;
@group(1) @binding(2) var<storage, read> qi: array<f32>;
@group(1) @binding(3) var<storage, read> qs: array<f32>;
@group(1) @binding(4) var<storage, read> qg: array<f32>;
@group(1) @binding(5) var<storage, read> qh: array<f32>;
// Largest hailstone of every column (mm), then Exner function and density of every level.
@group(1) @binding(6) var<storage, read> aux: array<f32>;
@group(1) @binding(7) var<storage, read_write> outMap: array<u32>;

${pp}

fn reflRgba(dbz: f32) -> u32 {
  var c = ${Ms(Fn[0])};
${Fn.slice(1).map((n,t)=>{const e=Fn[t];return`  c = select(c, mix(${Ms(e)}, ${Ms(n)}, clamp((dbz - ${e[0].toFixed(1)}) / ${(n[0]-e[0]).toFixed(1)}, 0.0, 1.0)), dbz > ${e[0].toFixed(1)});`}).join(`
`)}
  let p = vec3<u32>(select(vec3<f32>(10.0, 16.0, 28.0), c, dbz >= ${Fn[0][0].toFixed(1)}));
  return p.x | (p.y << 8u) | (p.z << 16u) | (255u << 24u);
}

@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  if (i >= nx || j >= ny) { return; }
  let col = i + nx * j;
  let hail = aux[col];
  var best = 1e-3;
  for (var k: i32 = 0; k < nz; k = k + 1) {
    let cid = col + nx * ny * k;
    let level = nx * ny + 2 * k;
    let tc = theta[cid] * aux[level] - 273.15;
    best = max(best, echoOf(qr[cid], qi[cid], qs[cid], qg[cid], qh[cid], aux[level + 1], tc, hail));
  }
  let row = ny - 1 - j;
  outMap[i + nx * row] = reflRgba(10.0 * log(best) / log(10.0));
}
`,Nx=`
${pt}
@group(1) @binding(0) var<storage, read> rainAccum: array<f32>;
@group(1) @binding(1) var<storage, read> snowDepth: array<f32>;
@group(1) @binding(2) var<storage, read_write> outMap: array<u32>;

fn coverByte(v: f32) -> u32 {
  let x = clamp(v, 0.0, 1.0) * 255.0;
  return u32(x);
}

@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  if (i >= nx || j >= ny) { return; }
  let s = i + j * nx;
  // Same scales and row order (south first) as packGroundCover on the CPU.
  let r = coverByte(rainAccum[s] / 16.0);
  let g = coverByte(snowDepth[s] / 0.1);
  outMap[i + nx * j] = r | (g << 8u);
}
`,Gx=`
${pt}
@group(1) @binding(0) var<storage, read> warm: array<vec4<f32>>;
@group(1) @binding(1) var<storage, read> rho0: array<f32>;
@group(1) @binding(2) var<storage, read_write> rainAccum: array<f32>;
@group(1) @binding(3) var<storage, read_write> precipRate: array<f32>;
${jt(4)}
@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  if (i >= nx || j >= ny) { return; }
  let ground = floorAt(i + nx * j);
  let cid = i + nx * (j + ny * ground);
  let r = max(0.0, warm[cid].w);
  let rho = rho0[ground];
  // Landed rain is the flux through the ground, ρ·qr·v (kg/m²/s = mm/s).
  let flux = rho * r * 36.34 * par.rainFall * pow(1e-3 * rho * r, 0.1364) * sqrt(1.2 / rho);
  let s = i + j * nx;
  rainAccum[s] = rainAccum[s] + flux * par.dt;
  precipRate[s] = flux * 3600.0;
}
`,Ux=`
${pt}
@group(1) @binding(0) var<storage, read_write> p: array<f32>;
@group(1) @binding(1) var<storage, read> rhs: array<f32>;
@group(1) @binding(2) var<storage, read> rho0: array<f32>;
@group(1) @binding(3) var<storage, read> rho0w: array<f32>;
@group(1) @binding(4) var<storage, read_write> pNext: array<f32>;

@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let k = i32(id.z);
  let nx = i32(par._pad0);
  let ny = i32(par._pad1);
  let nz = i32(par.nz);
  if (i >= nx || j >= ny || k >= nz) { return; }
  let idc = i + nx * (j + ny * k);
  let rho = rho0[k];
  let rhowB = rho0w[k];
  let rhowT = rho0w[k + 1];
  let dx = max(par._pad2, 1.0);
  let dy = max(par._pad3, 1.0);
  let dx2 = dx * dx;
  let dy2 = dy * dy;
  let dz2 = par.dz * par.dz;
  let diag = (2.0 * rho) / dx2 + (2.0 * rho) / dy2 + rhowT / dz2 + rhowB / dz2;
  let invDiag = 1.0 / max(diag, 1e-12);
  let rhoDx = rho / dx2;
  let rhoDy = rho / dy2;
  let rT = rhowT / dz2;
  let rB = rhowB / dz2;
  let ip = nearCell(i + 1, nx);
  let im = nearCell(i - 1, nx);
  let jp = nearCell(j + 1, ny);
  let jm = nearCell(j - 1, ny);
  let kp = min(k + 1, nz - 1);
  let km = max(k - 1, 0);
  let sum =
    rhoDx * (p[ip + nx * (j + ny * k)] + p[im + nx * (j + ny * k)]) +
    rhoDy * (p[i + nx * (jp + ny * k)] + p[i + nx * (jm + ny * k)]) +
    rT * p[i + nx * (j + ny * kp)] +
    rB * p[i + nx * (j + ny * km)];
  pNext[idc] = (sum - rhs[idc]) * invDiag;
}
`,Qu=n=>`
${pt}
@group(1) @binding(0) var<storage, read_write> p: array<f32>;
@group(1) @binding(1) var<storage, read> rhs: array<f32>;
@group(1) @binding(2) var<storage, read> rho0: array<f32>;
@group(1) @binding(3) var<storage, read> rho0w: array<f32>;
@group(1) @binding(4) var<storage, read_write> pNext: array<f32>;

@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let nx = i32(${n?"par._pad0":"par.nx"});
  let ny = i32(${n?"par._pad1":"par.ny"});
  let nz = i32(par.nz);
  if (i >= nx || j >= ny) { return; }
  let dx = ${n?"par._pad2":"par.dx"};
  let dy = ${n?"par._pad3":"par.dy"};
  let nxy = nx * ny;
  let c = i + nx * j;
  let e = nearCell(i + 1, nx) + nx * j;
  let w = nearCell(i - 1, nx) + nx * j;
  let n = i + nx * nearCell(j + 1, ny);
  let s = i + nx * nearCell(j - 1, ny);
  var last = 0.0;
  for (var k: i32 = 0; k < nz; k = k + 1) {
    let o = nxy * k;
    let below = select(0.0, rho0w[k] * par.lev[k].y * par.lev[k].z, k > 0);
    let sum = rho0[k] * ((p[e + o] + p[w + o]) / (dx * dx) + (p[n + o] + p[s + o]) / (dy * dy)) - rhs[c + o];
    last = (sum + below * last) * par.line[k].${n?"z":"x"};
    pNext[c + o] = last;
  }
  var x = 0.0;
  for (var k: i32 = nz - 1; k >= 0; k = k - 1) {
    let at = c + nxy * k;
    x = pNext[at] + par.line[k].${n?"w":"y"} * x;
    pNext[at] = mix(p[at], x, 0.85);
  }
}
`,Wx=Qu(!1),$x=Qu(!0),Vx=`
${pt}
@group(1) @binding(0) var<storage, read> fine: array<f32>;
@group(1) @binding(1) var<storage, read_write> coarse: array<f32>;

@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let I = i32(id.x);
  let J = i32(id.y);
  let k = i32(id.z);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  let cnx = i32(par._pad0);
  let cny = i32(par._pad1);
  if (I >= cnx || J >= cny || k >= nz) { return; }
  let i0 = min(nx - 1, I * 2);
  let i1 = min(nx - 1, i0 + 1);
  let j0 = min(ny - 1, J * 2);
  let j1 = min(ny - 1, j0 + 1);
  let a = fine[i0 + nx * (j0 + ny * k)];
  let b = fine[i1 + nx * (j0 + ny * k)];
  let c = fine[i0 + nx * (j1 + ny * k)];
  let d = fine[i1 + nx * (j1 + ny * k)];
  coarse[I + cnx * (J + cny * k)] = 0.25 * (a + b + c + d);
}
`,Hx=`
${pt}
@group(1) @binding(0) var<storage, read> coarse: array<f32>;
@group(1) @binding(1) var<storage, read_write> fine: array<f32>;

@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let k = i32(id.z);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  let cnx = i32(par._pad0);
  let cny = i32(par._pad1);
  if (i >= nx || j >= ny || k >= nz) { return; }
  let I = min(cnx - 1, i / 2);
  let J = min(cny - 1, j / 2);
  fine[i + nx * (j + ny * k)] = fine[i + nx * (j + ny * k)] + coarse[I + cnx * (J + cny * k)];
}
`,Xx=`
${pt}
@group(1) @binding(0) var<storage, read> p: array<f32>;
@group(1) @binding(1) var<storage, read> rhs: array<f32>;
@group(1) @binding(2) var<storage, read> rho0: array<f32>;
@group(1) @binding(3) var<storage, read> rho0w: array<f32>;
@group(1) @binding(4) var<storage, read_write> resid: array<f32>;

@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let k = i32(id.z);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  if (i >= nx || j >= ny || k >= nz) { return; }
  let idc = i + nx * (j + ny * k);
  let rho = rho0[k];
  let rhowB = rho0w[k];
  let rhowT = rho0w[k + 1];
  let dx2 = par.dx * par.dx;
  let dy2 = par.dy * par.dy;
  let rT = rhowT * par.lev[k].y * par.lev[k + 1].z;
  let rB = rhowB * par.lev[k].y * par.lev[k].z;
  let diag = (2.0 * rho) / dx2 + (2.0 * rho) / dy2 + rT + rB;
  let rhoDx = rho / dx2;
  let rhoDy = rho / dy2;
  let ip = nearCell(i + 1, nx);
  let im = nearCell(i - 1, nx);
  let jp = nearCell(j + 1, ny);
  let jm = nearCell(j - 1, ny);
  let kp = min(k + 1, nz - 1);
  let km = max(k - 1, 0);
  let sum =
    rhoDx * (p[ip + nx * (j + ny * k)] + p[im + nx * (j + ny * k)]) +
    rhoDy * (p[i + nx * (jp + ny * k)] + p[i + nx * (jm + ny * k)]) +
    rT * p[i + nx * (j + ny * kp)] +
    rB * p[i + nx * (j + ny * km)];
  // Same residual as FluidSolver.residualLevel. The previous sign left a
  // nonzero residual at the Jacobi solution and the coarse correction
  // kept adding pressure back into the wind.
  resid[idc] = rhs[idc] - sum + diag * p[idc];
}
`,Jx=45,Yx=15,Kx=900,Qx=1500;function Zu(n,t,e,a){const o=(n.xExtent+n.yExtent)/2,r=c=>1-Math.exp(-a/Math.max(Kx,o/c)),i=r(Jx),s=r(Yx),l=new Float32Array(8*n.nz);for(let c=0;c<n.nz;c++){const h=Math.max(0,Math.min(1,(n.lv.zc[c]-Qx)/1e3));l.set([t.theta0[c]+((e==null?void 0:e.theta[c])??0),Math.max(0,t.qv0[c]+((e==null?void 0:e.qv[c])??0)),t.u0[c]+((e==null?void 0:e.u[c])??0),t.v0[c]+((e==null?void 0:e.v[c])??0),s+(i-s)*h,s,s,0],8*c)}return l}function Zx(n,t,e,a){const{nx:o,ny:r,nz:i}=n,s=o*r;for(let l=0;l<i;l++){const[c,h,u,d,p,f,y]=e.subarray(8*l,8*l+7);for(let m=0;m<s;m++){if(a&&l<a[m])continue;const g=m+s*l;Math.abs(t.w[g])>1||(t.theta[g]+=(c-t.theta[g])*p,!(t.qc[g]+t.qr[g]+t.qi[g]+t.qs[g]+t.qg[g]+t.qh[g]>1e-5)&&(t.qv[g]+=(h-t.qv[g])*f))}const x=(o+1)*r;for(let m=x*l;m<x*(l+1);m++)t.u[m]+=(u-t.u[m])*y;const w=o*(r+1);for(let m=w*l;m<w*(l+1);m++)t.v[m]+=(d-t.v[m])*y}}const tw=`
${pt}
@group(1) @binding(0) var<storage, read_write> warm: array<vec4<f32>>;
@group(1) @binding(1) var<storage, read> cold: array<vec4<f32>>;
@group(1) @binding(2) var<storage, read> w: array<f32>;
@group(1) @binding(3) var<storage, read_write> u: array<f32>;
@group(1) @binding(4) var<storage, read_write> v: array<f32>;
@group(1) @binding(5) var<storage, read> air: array<vec4<f32>>;
${jt(6)}
@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let k = i32(id.z);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  if (k >= i32(par.nz)) { return; }
  let fresh = air[2 * k];
  let part = air[2 * k + 1];
  let iC = nearCell(i, nx);
  let jC = nearCell(j, ny);
  let here = floorAt(iC + nx * jC);
  if (i < nx && j < ny && k >= here) {
    let c = i + nx * (j + ny * k);
    let q = warm[c];
    let ice = cold[c];
    let wet = q.z + q.w + ice.x + ice.y + ice.z + ice.w;
    let calm = select(0.0, 1.0, abs(w[c]) <= 1.0);
    let clear = select(0.0, calm, wet <= 1e-5);
    warm[c] = vec4<f32>(q.x + (fresh.x - q.x) * part.x * calm, q.y + (fresh.y - q.y) * part.y * clear, q.z, q.w);
  }
  if (i <= nx && j < ny && k >= max(here, floorAt(nearCell(i - 1, nx) + nx * jC))) {
    let at = i + (nx + 1) * (j + ny * k);
    u[at] = u[at] + (fresh.z - u[at]) * part.z;
  }
  if (i < nx && j <= ny && k >= max(here, floorAt(iC + nx * nearCell(j - 1, ny)))) {
    let at = i + nx * (j + (ny + 1) * k);
    v[at] = v[at] + (fresh.w - v[at]) * part.z;
  }
}
`;function on(n,t){return t.u===0&&t.v===0?n:{...n,u:n.u.map(e=>e+t.u),v:n.v.map(e=>e+t.v),u0:n.u0.map(e=>e+t.u),v0:n.v0.map(e=>e+t.v)}}const ew=15e-5,nw=1e-4,aw=.25,ow=4e-4,yi=.35,iw=.3,rw=120,td=9e4;function ed(n,t){return((n*73856093^t*19349663^(n+17)*(t+91)*83492791)>>>0)%1e3/1e3}function sw(n,t,e,a,o){if(e<=0)return;const{nx:r,ny:i,nz:s,dx:l,dy:c,lv:h}=n,u=new Float32Array(s),d=new Float32Array(s),p=new Float32Array(s),f=new Float32Array(s),y=Gt(),x=Math.max(1,r-1),w=Math.max(1,i-1),m=Math.max(l,c,1),g=Math.min(.08,Math.max(.015,td*td/(m*m)));for(let v=0;v<i;v++){const b=v/w;for(let k=0;k<r;k++){const M=k+v*r,q=o?o[M]:0,z=q>yi&&ed(k,v)<iw;let A=z?q:0;if(y.enabled!==!1){const D=k/x;for(const G of y.centers){if(!G.enabled||G.kind!=="low")continue;const J=Math.hypot(D-G.x,b-G.y);A+=G.hPa/10*Math.exp(-(J*J)/(2*.18*.18))}}const C=a?a[M]:0;if(A<yi){const D=n.idx(k,v,C),G=t.theta[D]-t.theta0[C];if(G>2.4&&ed(k,v)<g){const J=Math.min(1.2,(G-2)/5);A=Math.max(A,yi+.08*J)}}if(A<yi)continue;for(let D=0;D<s;D++){const G=n.idx(k,v,D);u[D]=h.zc[D],d[D]=t.p0[D],p[D]=yt(t.theta[G],t.p0[D]);const J=Math.max(0,t.qv[G]),Y=J*t.p0[D]/(.622+J);f[D]=Je(Math.max(1,Y))+273.15}for(let D=0;D<C;D++)p[D]=p[C],f[D]=f[C];const S=Vy(u,d,p,f,s,n.zTop);if(S.cape<400||S.cin>(z?rw:40)||S.elM<=S.lclM+500)continue;const T=ow*Math.sqrt(S.cape)*Math.min(1,e/600)*Math.min(1.5,A);if(T<=0)continue;const j=Math.max(C,Math.min(s-2,Math.floor(h.faceOf(S.lclM)))),E=Math.max(j+1,Math.min(s-1,Math.floor(h.faceOf(S.elM))));let F=t.theta[n.idx(k,v,j)],_=t.qv[n.idx(k,v,j)],B=0;for(let D=j;D<=E;D++){const G=n.idx(k,v,D),J=ew*h.h[D];F=(F+J*t.theta[G])/(1+J),_=(_+J*t.qv[G])/(1+J);const Y=yt(F,t.p0[D]),W=Pt(Y,t.p0[D]);if(_>W){const X=_-W;_=W,B+=X,F+=Dt/ot*X*(F/Math.max(Y,1))}if(D>j&&D<s-1){const X=n.idx(k,v,D+1),$=T/Math.max(t.rho0[D],.1)*(1-nw*(h.zc[D]-h.zc[j])),it=Math.min(.2,$*e/h.h[D]);t.theta[G]+=(t.theta[X]-t.theta[G])*it,t.qv[G]=Math.max(0,t.qv[G]+(t.qv[X]-t.qv[G])*it)}}if(B<1e-5)continue;const R=B*aw,L=B-R,O=Math.min(.06,T*Math.max(e,1)/Math.max(t.rho0[E]*h.h[E],.05)),N=n.idx(k,v,E);t.qc[N]+=L*.6*O,t.qr[N]+=R*.4*O,E>0&&(t.qc[n.idx(k,v,E-1)]+=L*.4*O,t.qr[n.idx(k,v,E-1)]+=R*.3*O);const U=R*.3*O*t.rho0[j]*h.h[j],I=M;t.rainAccum[I]+=U,e>0&&(t.precipRate[I]+=U/e*3600);for(let D=C;D<j;D++){const G=n.idx(k,v,D);t.theta[G]-=.15*R*O*(Dt/ot),t.qv[G]=Math.max(0,t.qv[G]-.1*R*O)}}}}function nd(n,t){if(n*t<=0)return 0;const e=.5*(n+t),a=2*(Math.abs(n)<Math.abs(t)?n:t);return e>0?e<a?e:a:e>a?e:a}function _n(n,t,e,a,o){if(o>=0){const i=nd(t-n,e-t);return t+.5*i}const r=nd(e-t,a-e);return e-.5*r}function ks(n,t){return n<0?0:n>=t?t-1:n}function lw(n,t,e,a,o,r,i,s=0,l=0){const c=s?o-s*Math.floor(o/s):Math.min(t-1,Math.max(0,o)),h=l?r-l*Math.floor(r/l):Math.min(e-1,Math.max(0,r)),u=Math.min(a-1,Math.max(0,i)),d=Math.min(s?s-1:Math.max(0,t-2),Math.floor(c)),p=Math.min(l?l-1:Math.max(0,e-2),Math.floor(h)),f=Math.min(Math.max(0,a-2),Math.floor(u)),y=c-d,x=h-p,w=u-f,m=d>0?d-1:s?s-1:0,g=s?(d+1)%s:Math.min(t-1,d+1),v=s?(d+2)%s:Math.min(t-1,d+2),b=p>0?p-1:l?l-1:0,k=l?(p+1)%l:Math.min(e-1,p+1),M=l?(p+2)%l:Math.min(e-1,p+2),q=-y*(y-1)*(y-2)/6,z=(y+1)*(y-1)*(y-2)/2,A=-(y+1)*y*(y-2)/2,C=(y+1)*y*(y-1)/6,S=-x*(x-1)*(x-2)/6,T=(x+1)*(x-1)*(x-2)/2,j=-(x+1)*x*(x-2)/2,E=(x+1)*x*(x-1)/6;let F=1/0,_=-1/0,B=0;for(let R=-1;R<=2;R++){const L=t*e*ks(f+R,a),O=L+t*p,N=L+t*k,U=n[O+d],I=n[O+g],D=n[N+d],G=n[N+g];if(R===-1||R===2){const X=R===-1?-w*(w-1)*(w-2)/6:(w+1)*w*(w-1)/6,$=U+(I-U)*y,it=D+(G-D)*y;B+=X*($+(it-$)*x);continue}F=Math.min(F,U,I,D,G),_=Math.max(_,U,I,D,G);const J=L+t*b,Y=L+t*M,W=R===0?(w+1)*(w-1)*(w-2)/2:-(w+1)*w*(w-2)/2;B+=W*(S*(n[J+d]+(n[J+g]-n[J+d])*y)+T*(q*n[O+m]+z*U+A*I+C*n[O+v])+j*(q*n[N+m]+z*D+A*G+C*n[N+v])+E*(n[Y+d]+(n[Y+g]-n[Y+d])*y))}return Math.min(_,Math.max(F,B))}function qs(n){return`
fn cubicWeights(t: f32) -> vec4<f32> {
  return vec4<f32>(
    -t * (t - 1.0) * (t - 2.0) / 6.0,
    (t + 1.0) * (t - 1.0) * (t - 2.0) / 2.0,
    -(t + 1.0) * t * (t - 2.0) / 2.0,
    (t + 1.0) * t * (t - 1.0) / 6.0,
  );
}

// Needs a kernel whose parameters have par.wrap.
fn windRow(i: i32, n: i32, period: i32) -> i32 {
  let side = i32(par.wrap) * period;
  return clamp(i + select(0, side, i < 0) - select(0, side, i >= period), 0, n - 1);
}

// period: cells after which x and y repeat when the edges are wrapped.
fn sampleWind(n: vec3<i32>, period: vec2<i32>, at: vec3<f32>) -> f32 {
  let wrapped = par.wrap > 0.5;
  let top = n - vec3<i32>(1);
  let held = clamp(at, vec3<f32>(0.0), vec3<f32>(top));
  let per = vec2<f32>(period);
  let turned = vec3<f32>(at.xy - per * floor(at.xy / per), held.z);
  let q = select(held, turned, wrapped);
  let last = max(vec3<i32>(0), n - vec3<i32>(2));
  let b = min(select(last, vec3<i32>(period - vec2<i32>(1), last.z), wrapped), vec3<i32>(q));
  let f = q - vec3<f32>(b);
  let wx = cubicWeights(f.x);
  let wy = cubicWeights(f.y);
  let wz = cubicWeights(f.z);
  let i0 = windRow(b.x - 1, n.x, period.x);
  let i2 = windRow(b.x + 1, n.x, period.x);
  let i3 = windRow(b.x + 2, n.x, period.x);
  let j0 = windRow(b.y - 1, n.y, period.y);
  let j2 = windRow(b.y + 1, n.y, period.y);
  let j3 = windRow(b.y + 2, n.y, period.y);
  var lo = 1e30;
  var hi = -1e30;
  var sum = 0.0;
  for (var kk: i32 = 0; kk < 4; kk = kk + 1) {
    let plane = n.x * n.y * clamp(b.z + kk - 1, 0, top.z);
    let r1 = plane + n.x * b.y;
    let r2 = plane + n.x * j2;
    let a1 = ${n}[r1 + b.x];
    let b1 = ${n}[r1 + i2];
    let a2 = ${n}[r2 + b.x];
    let b2 = ${n}[r2 + i2];
    if (kk == 0 || kk == 3) {
      sum = sum + wz[kk] * mix(mix(a1, b1, f.x), mix(a2, b2, f.x), f.y);
      continue;
    }
    lo = min(lo, min(min(a1, b1), min(a2, b2)));
    hi = max(hi, max(max(a1, b1), max(a2, b2)));
    let r0 = plane + n.x * j0;
    let r3 = plane + n.x * j3;
    let line = vec4<f32>(
      mix(${n}[r0 + b.x], ${n}[r0 + i2], f.x),
      dot(wx, vec4<f32>(${n}[r1 + i0], a1, b1, ${n}[r1 + i3])),
      dot(wx, vec4<f32>(${n}[r2 + i0], a2, b2, ${n}[r2 + i3])),
      mix(${n}[r3 + b.x], ${n}[r3 + i2], f.x),
    );
    sum = sum + wz[kk] * dot(wy, line);
  }
  return clamp(sum, lo, hi);
}
`}let Pe=new Float64Array(0);const xi=1.5;function cw(n,t,e){const{nx:a,ny:o,nz:r,dx:i,dy:s,lv:l}=n,c=a*o,h=a+1,u=o+1,{u:d,v:p,w:f}=t;f.fill(0),Pe.length<c&&(Pe=new Float64Array(c)),Pe.fill(0);for(let y=0;y<r-1;y++){const x=t.rho0[y],w=l.h[y],m=t.rho0w[y+1];for(let g=0;g<o;g++){const v=(y*o+g)*h,b=(y*u+g)*a,k=b+a,M=g*a,q=M+(y+1)*c;for(let z=0;z<a;z++){if(e&&y<e[M+z])continue;const A=(d[v+z+1]-d[v+z])/i,C=(p[k+z]-p[b+z])/s;let S=Pe[M+z]-x*(A+C)*w,T=m>1e-6?S/m:0;T>xi?(T=xi,S=T*m):T<-xi&&(T=-xi,S=T*m),Pe[M+z]=S,f[q+z]=T}}}}function hw(n,t,e,a,o){const{nx:r,ny:i,nz:s,lv:l}=n,c=r*i,h=!!(a&&o&&a.length>=c*s);Pe.length<c&&(Pe=new Float64Array(c)),Pe.fill(0);const{p:u,theta:d,qv:p}=t;for(let f=s-1;f>=0;f--){const y=f*c,x=f<s-1?l.hw[f+1]:0,w=t.theta0[f],m=t.qv0[f];for(let g=0;g<c;g++){const v=y+g;if(f<s-1&&!(e&&f<e[g])){const b=d[v]*(1+.608*p[v]),k=h?a[v]:w,M=h?o[v]:m,q=k*(1+.608*M),z=(b-q)/(q>1?q:1);Pe[g]+=Nt*z*x/(k>1?k:1)}u[v]=Pe[g]}}}function uw(n,t,e,a){const{nx:o,ny:r,nz:i,dx:s,dy:l}=n,c=o*r,h=ct().buoyancyScale,u=Math.min(8,25*Math.max(e,.001)/60);for(let d=0;d<i;d++){const p=t.theta0[d];for(let f=0;f<r;f++){const y=d*c+f*o;for(let x=n.wrap?0:1;x<o;x++){const w=n.nearI(x-1);if(a&&(d<a[x+f*o]||d<a[w+f*o]))continue;const m=(t.p[y+x]-t.p[y+w])/s;let g=-p*m*e*h;g>u?g=u:g<-u&&(g=-u),t.u[n.uIdx(x,f,d)]+=g}}for(let f=n.wrap?0:1;f<r;f++){const y=n.nearJ(f-1),x=d*c+f*o,w=d*c+y*o;for(let m=0;m<o;m++){if(a&&(d<a[m+f*o]||d<a[m+y*o]))continue;const g=(t.p[x+m]-t.p[w+m])/l;let v=-p*g*e*h;v>u?v=u:v<-u&&(v=-u),t.v[n.vIdx(m,f,d)]+=v}}}kn(n,t.u,t.v)}function dw(n,t,e,a,o,r){const{nx:i,ny:s,nz:l,dx:c,dy:h}=n,u=i+1,{u:d,v:p}=t,f=x=>n.wrap?Ot(x,i,!0):ks(x,i+1),y=x=>n.wrap?Ot(x,s,!0):ks(x,s+1);for(let x=0;x<l;x++){const w=u*s*x,m=i*(s+1)*x;for(let g=0;g<s;g++){const v=w+u*g,b=w+u*n.nearJ(g-1),k=w+u*n.nearJ(g+1),M=m+i*g,q=M+i;for(let z=0;z<=i;z++){const A=z>0&&z<i,C=A?z-1:n.nearI(z-1),S=A?z:n.nearI(z),T=v+z;if(r&&(x<r[C+g*i]||x<r[S+g*i])){a[T]=0;continue}const j=d[T],E=.25*(p[M+C]+p[M+S]+p[q+C]+p[q+S]),F=-((j>=0?j*(j-d[A?T-1:v+f(z-1)]):j*(d[A?T+1:v+f(z+1)]-j))/c)-(E>=0?E*(j-d[b+z]):E*(d[k+z]-j))/h;a[T]=j+F*e}}for(let g=0;g<=s;g++){const v=n.nearJ(g-1),b=n.nearJ(g),k=m+i*g,M=m+i*y(g-1),q=m+i*y(g+1),z=w+u*v,A=w+u*b;for(let C=0;C<i;C++){const S=k+C;if(r&&(x<r[C+v*i]||x<r[C+b*i])){o[S]=0;continue}const T=p[S],j=.25*(d[z+C]+d[z+C+1]+d[A+C]+d[A+C+1]),E=C>0&&C<i-1,F=-((j>=0?j*(T-p[E?S-1:k+n.nearI(C-1)]):j*(p[E?S+1:k+n.nearI(C+1)]-T))/c)-(T>=0?T*(T-p[M+C]):T*(p[q+C]-T))/h;o[S]=T+F*e}}}for(let x=0;x<a.length;x++){const w=a[x];a[x]=Number.isFinite(w)?w>80?80:w<-80?-80:w:0}for(let x=0;x<o.length;x++){const w=o[x];o[x]=Number.isFinite(w)?w>80?80:w<-80?-80:w:0}t.u.set(a),t.v.set(o),kn(n,t.u,t.v)}function fw(n,t,e,a){const{nx:o,ny:r,nz:i,dx:s,dy:l}=n,c=Math.min(.2*s*s/Math.max(e,1),.15*s*s),h=c*e/(s*s),u=c*e/(l*l);if(h<=0&&u<=0)return;const{u:d,v:p}=t,{wrap:f}=n;for(let y=0;y<i;y++)for(let x=0;x<r;x++){const w=(o+1)*(x+r*y),m=o*(x+(r+1)*y),g=m+o;for(let v=0;v<o;v++){if(a&&y<a[v+x*o])continue;const b=(d[w+v+1]-d[w+v])/s,k=(p[g+v]-p[m+v])/l,M=b+k,q=h*M*s,z=u*M*l;(v>0||f)&&(d[w+v]+=q),v<o-1?d[w+v+1]-=q:f&&(d[w]-=q),(x>0||f)&&(p[m+v]+=z),x<r-1?p[g+v]-=z:f&&(p[o*(r+1)*y+v]-=z)}}kn(n,t.u,t.v)}const ao={sum:new Float64Array(0),west:new Float64Array(0),south:new Float64Array(0)},ad=new WeakMap;function mw(n,t,e){const{nx:a,ny:o,nz:r,dx:i,dy:s,lv:l,wrap:c}=n,h=a*o;let u=ad.get(t);(!u||u.length!==h)&&ad.set(t,u=new Float64Array(h)),ao.sum.length!==h&&(ao.sum=new Float64Array(h),ao.west=new Float64Array((a+1)*o),ao.south=new Float64Array(a*(o+1)));const{sum:d,west:p,south:f}=ao;d.fill(0),p.fill(0),f.fill(0);const{u:y,v:x}=t;for(let q=0;q<r;q++){const z=t.rho0[q]*l.h[q];for(let A=0;A<o;A++){const C=A*a,S=A*(a+1),T=(a+1)*(A+o*q);for(let j=0;j<=a;j++){if(e&&(q<e[n.nearI(j-1)+C]||q<e[n.nearI(j)+C]))continue;p[j+S]+=z;const E=z*y[T+j]/i;j<a&&(d[j+C]-=E),j>0&&(d[j-1+C]+=E)}}for(let A=0;A<=o;A++){const C=A*a,S=n.nearJ(A-1)*a,T=n.nearJ(A)*a,j=a*(A+(o+1)*q);for(let E=0;E<a;E++){if(e&&(q<e[E+S]||q<e[E+T]))continue;f[E+C]+=z;const F=z*x[j+E]/s;A<o&&(d[E+C]-=F),A>0&&(d[E+C-a]+=F)}}}const w=1/(i*i),m=1/(s*s);let g=0,v=0;for(let q=0;q<h;q++)v+=d[q]/h;if(c)for(let q=0;q<h;q++)d[q]-=v;for(let q=0;q<h;q++)g=Math.max(g,Math.abs(d[q]));const b=Math.max(1e-4,.001*g),k=2/(1+Math.sin(Math.PI/Math.max(a,o)));for(let q=0;q<200;q++){let z=0;for(let A=0;A<2;A++)for(let C=0;C<o;C++){const S=C*a,T=C*(a+1),j=C>0||c,E=C<o-1||c,F=n.nearJ(C-1)*a,_=n.nearJ(C+1)*a;for(let B=C+A&1;B<a;B+=2){const R=B+S,L=p[B+T]*w,O=p[B+1+T]*w,N=f[R]*m,U=f[R+a]*m,I=L+O+N+U;if(!(I>0))continue;const G=(B>0?L*u[R-1]:c?L*u[S+a-1]:0)+(B<a-1?O*u[R+1]:c?O*u[S]:0)+(j?N*u[B+F]:0)+(E?U*u[B+_]:0)-I*u[R]-d[R],J=Math.abs(G);J>z&&(z=J),u[R]+=k*G/I}}if(z<b)break}const M=(q,z)=>!c&&(q<0||q>=a||z<0||z>=o)?0:u[n.nearI(q)+n.nearJ(z)*a];for(let q=0;q<o;q++)for(let z=0;z<=a;z++)p[z+q*(a+1)]=(M(z,q)-M(z-1,q))/i;for(let q=0;q<=o;q++)for(let z=0;z<a;z++)f[z+q*a]=(M(z,q)-M(z,q-1))/s;for(let q=0;q<r;q++){for(let z=0;z<o;z++){const A=z*(a+1),C=(a+1)*(z+o*q);for(let S=0;S<=a;S++)e&&(q<e[n.nearI(S-1)+z*a]||q<e[n.nearI(S)+z*a])||(y[C+S]-=p[S+A])}for(let z=0;z<=o;z++){const A=n.nearJ(z-1)*a,C=n.nearJ(z)*a,S=a*(z+(o+1)*q);for(let T=0;T<a;T++)e&&(q<e[T+A]||q<e[T+C])||(x[S+T]-=f[T+z*a])}}}function pw(n,t,e,a,o,r,i,s,l){hw(n,t,i,s,l),uw(n,t,e,i),ts(n,t,e,r,i),dw(n,t,e,a,o,i),fw(n,t,e,i),mw(n,t,i),cw(n,t,i);for(let c=0;c<t.w.length;c++)Number.isFinite(t.w[c])||(t.w[c]=0)}const ia={x:new Float64Array(0),y:new Float64Array(0),z:new Float64Array(0)};function wi(n,t,e,a,o,r,i,s,l,c,h){const{x:u,y:d,z:p}=ia,f=e*(s+a*l),y=e*a,x=(c||e)-2,w=(h||a)-2,m=o-1,g=o>2?o-2:0;for(let v=r;v<i;v++){const b=v-u[v],k=s-d[v],M=l-p[v];if(!(b>=1&&b<x&&k>=1&&k<w&&M===M)){n[f+v]=lw(t,e,a,o,b,k,M,c,h);continue}const q=M>m?m:M>0?M:0,z=b|0,A=k|0,C=q|0,S=C>g?g:C,T=b-z,j=k-A,E=q-S,F=-T*(T-1)*(T-2)/6,_=(T+1)*(T-1)*(T-2)/2,B=-(T+1)*T*(T-2)/2,R=(T+1)*T*(T-1)/6,L=-j*(j-1)*(j-2)/6,O=(j+1)*(j-1)*(j-2)/2,N=-(j+1)*j*(j-2)/2,U=(j+1)*j*(j-1)/6;let I=z+e*A+y*(S>0?S-1:0),D=t[I],G=t[I+e],J=D+(t[I+1]-D)*T,Y=G+(t[I+e+1]-G)*T,W=-E*(E-1)*(E-2)/6*(J+(Y-J)*j);I=z+e*A+y*S,D=t[I];let X=t[I+1];G=t[I+e];let $=t[I+e+1],it=Math.min(Math.min(D,X),Math.min(G,$)),Mt=Math.max(Math.max(D,X),Math.max(G,$)),et=t[I-e],lt=t[I+2*e];W+=(E+1)*(E-1)*(E-2)/2*(L*(et+(t[I-e+1]-et)*T)+O*(F*t[I-1]+_*D+B*X+R*t[I+2])+N*(F*t[I+e-1]+_*G+B*$+R*t[I+e+2])+U*(lt+(t[I+2*e+1]-lt)*T)),I=z+e*A+y*(S<m?S+1:m),D=t[I],X=t[I+1],G=t[I+e],$=t[I+e+1],it=Math.min(it,Math.min(Math.min(D,X),Math.min(G,$))),Mt=Math.max(Mt,Math.max(Math.max(D,X),Math.max(G,$))),et=t[I-e],lt=t[I+2*e],W+=-(E+1)*E*(E-2)/2*(L*(et+(t[I-e+1]-et)*T)+O*(F*t[I-1]+_*D+B*X+R*t[I+2])+N*(F*t[I+e-1]+_*G+B*$+R*t[I+e+2])+U*(lt+(t[I+2*e+1]-lt)*T)),I=z+e*A+y*(S+2<m?S+2:m),D=t[I],G=t[I+e],J=D+(t[I+1]-D)*T,Y=G+(t[I+e+1]-G)*T,W+=(E+1)*E*(E-1)/6*(J+(Y-J)*j),n[f+v]=Math.min(Mt,Math.max(it,W))}}let Rn=new Float32Array(0);function zs(n,t,e,a,o,r,i,s,l,c,h,u,d,p,f,y,x){const w=n?n.bx*n.by:0;let m=!1;if(n)for(let T=0;T<w&&!m;T++)m=!n.on[T+y*w]&&!n.on[T+x*w];if(!n||!m){for(let T=d;T<p;T++)f(T,h,u),wi(e,a,o,r,i,h,u,T,s,l,c);return}const{bx:g,by:v,on:b,plan:k}=n,M=k.block,q=Math.exp(-t/k.settleS),z=(T,j)=>{const E=Math.min(g-1,T)+g*Math.min(v-1,j);return!b[E+y*w]&&!b[E+x*w]},A=Wn(o,M),C=Wn(r,M);Rn.length<A*C&&(Rn=new Float32Array(A*C));const S=o*r*s;for(let T=0;T<C;T++){const j=Math.min(T*M,r-1);for(let E=0;E<A;E++){const F=Math.min(E*M,o-1),_=Math.max(0,E-1),B=Math.max(0,T-1);if(!(z(_,B)||z(E,B)||z(_,T)||z(E,T)))continue;const R=F+o*j+S;let L=a[R];F>=h&&F<u&&j>=d&&j<p&&(f(j,F,F+1),wi(e,a,o,r,i,F,F+1,j,s,l,c),L=e[R]),Rn[E+A*T]=L-q*a[R]}}for(let T=d;T<p;T++){const j=Math.floor(T/M),E=o*T+S,F=Math.min(j+1,C-1),_=(T-j*M)/Math.max(1,Math.min(j*M+M,r-1)-j*M),B=T%M===0?Math.max(0,j-1):j;for(let R=h;R<u;){const L=Math.floor(R/M),O=Math.min(u,(L+1)*M);let N=R;if(z(L,j)&&z(L,B)){const U=R%M===0&&L>0&&!(z(L-1,j)&&z(L-1,B))?1:0;U&&(f(T,R,R+1),wi(e,a,o,r,i,R,R+1,T,s,l,c));const I=Math.min(L+1,A-1),D=Rn[L+A*j]*(1-_)+Rn[L+A*F]*_,J=(Rn[I+A*j]*(1-_)+Rn[I+A*F]*_-D)/Math.max(1,Math.min(L*M+M,o-1)-L*M);for(N=R+U;N<O;N++)e[E+N]=q*a[E+N]+D+J*(N-L*M)}else f(T,R,O),wi(e,a,o,r,i,R,O,T,s,l,c);R=O}}}function yw(n,t,e,a,o,r,i,s=!0,l=null){const c=n,{nx:h,ny:u,nz:d,dx:p,dy:f,lv:y,wrap:x}=c,{u:w,v:m,w:g}=t,v=e/p,b=e/f,k=x?h:0,M=x?u:0,q=h*u;ia.x.length!==h+1&&(ia.x=new Float64Array(h+1),ia.y=new Float64Array(h+1),ia.z=new Float64Array(h+1));const{x:z,y:A,z:C}=ia;for(let S=0;S<d;S++){const T=e/y.h[S];zs(l,e,a,w,h+1,u,d,S,k,M,x?0:1,x?h+1:h,0,u,(j,E,F)=>{const _=(h+1)*(j+u*S),B=h*(j+(u+1)*S),R=h*j+q*S;for(let L=E;L<F;L++){const O=L>0?L-1:h-1,N=L<h?L:0,U=.25*(m[B+O]+m[B+N]+m[B+h+O]+m[B+h+N]),I=.25*(g[R+O]+g[R+N]+g[R+q+O]+g[R+q+N]);z[L]=w[_+L]*v,A[L]=U*b,C[L]=I*T}},S,S);for(let j=0;j<u;j++){const E=(h+1)*(j+u*S);if(!x)for(let F=0;F<=h;F+=h)a[E+F]=s?w[E+F]:t.u0[S]+Xi(F===0?0:1,j/Math.max(1,u-1),y.zc[S]).du;if(i)for(let F=0;F<=h;F++)(S<i[c.nearI(F-1)+j*h]||S<i[c.nearI(F)+j*h])&&(a[E+F]=0)}}for(let S=0;S<d;S++){const T=e/y.h[S];zs(l,e,o,m,h,u+1,d,S,k,M,0,h,x?0:1,x?u+1:u,(j,E,F)=>{const _=h*(j+(u+1)*S),B=c.nearJ(j-1),R=c.nearJ(j),L=(h+1)*(B+u*S),O=(h+1)*(R+u*S),N=h*B+q*S,U=h*R+q*S;for(let I=E;I<F;I++){const D=.25*(w[L+I]+w[L+I+1]+w[O+I]+w[O+I+1]),G=.25*(g[N+I]+g[U+I]+g[N+q+I]+g[U+q+I]);z[I]=D*v,A[I]=m[_+I]*b,C[I]=G*T}},S,S);for(let j=0;j<=u;j++){const E=h*(j+(u+1)*S),F=c.nearJ(j-1),_=c.nearJ(j);if(!x&&(j===0||j===u))for(let B=0;B<h;B++)o[E+B]=s?m[E+B]:t.v0[S]+Xi(B/Math.max(1,h-1),j===0?0:1,y.zc[S]).dv;if(i)for(let B=0;B<h;B++)(S<i[B+F*h]||S<i[B+_*h])&&(o[E+B]=0)}}r.fill(0,0,q),r.fill(0,d*q,(d+1)*q);for(let S=1;S<d;S++){const T=e/y.hw[S];if(zs(l,e,r,g,h,u,d+1,S,k,M,0,h,0,u,(j,E,F)=>{const _=h*j+q*S,B=(h+1)*(j+u*S),R=B-(h+1)*u,L=h*(j+(u+1)*S),O=L-h*(u+1);for(let N=E;N<F;N++){const U=.25*(w[R+N]+w[R+N+1]+w[B+N]+w[B+N+1]),I=.25*(m[O+N]+m[O+h+N]+m[L+N]+m[L+h+N]);z[N]=U*v,A[N]=I*b,C[N]=g[_+N]*T}},S-1,S),i)for(let j=0;j<q;j++)S<i[j]&&(r[j+q*S]=0)}t.u.set(a),t.v.set(o),t.w.set(r),kn(c,t.u,t.v)}function oo(n,t,e,a,o,r,i,s,l,c){for(let h=0;h<c;h++){const u=e[o+h],d=e[r+h],p=d-u;let f,y,x;const w=s[l+h]>=0;if(w?(f=u,y=u-e[a+h],x=p):(f=d,y=p,x=e[i+h]-d),!(y*x<=0)){let m=.5*(y+x);const g=2*(Math.abs(y)<Math.abs(x)?y:x);(m>0?m>=g:m<=g)&&(m=g),f=w?f+.5*m:f-.5*m}n[t+h]=f}}function xw(n,t,e,a,o,r,i,s,l,c,h,u,d,p,f,y,x,w,m,g,v,b,k,M,q,z){let A=s[l],C=c[0];for(let S=0;S<a;S++){const T=t[e+S],j=r?0:T,E=k[S],F=s[l+S+1],_=c[S+1],B=-((F*(_-j)-A*(C-j))/h+(u[d+a+S]*(p[y+S]-j)-u[d+S]*(p[f+S]-j))/x+(q*w[g+S]*(E-j)-M*w[m+S]*(v[b+S]-j))/z),R=T+B*o;n[e+S]=i&&R<=0?0:R,v[b+S]=E,A=F,C=_}}const Fe={x:new Float64Array(0),y:new Float64Array(0),below:new Float64Array(0),belowK:new Int32Array(0),z:new Float64Array(0),any:new Uint8Array(0)};function ww(n,t,e){return(Fe.below.length!==n*t||Fe.any.length!==t*e||Fe.z.length!==n)&&(Fe.x=new Float64Array(n+1),Fe.y=new Float64Array(2*n),Fe.below=new Float64Array(n*t),Fe.belowK=new Int32Array(t),Fe.z=new Float64Array(n),Fe.any=new Uint8Array(t*e)),Fe}function gw(n,t,e,a,o,r=!0){const i=n,{nx:s,ny:l,nz:c,dx:h,dy:u,lv:d}=i,p=s*l,{u:f,v:y,w:x}=t,w=[t.theta,t.qv,t.qc,t.qr,t.qi,t.qs,t.qg,t.qh,t.ni],m=[a.th,a.qv,a.qc,a.qr,a.qi,a.qs,a.qg,a.qh,a.ni],{x:g,y:v,below:b,belowK:k,z:M,any:q}=ww(s,l,c);for(let z=0;z<w.length;z++){const A=w[z],C=m[z],S=z===0,T=z===1,j=z>=2;let E=!1;if(j){E=!0;for(let F=0;F<l*c;F++){let _=0;for(let B=F*s,R=B+s;B<R;B++)if(A[B]!==0){_=1;break}q[F]=_,_&&(E=!1)}}if(E){C.fill(0);continue}k.fill(-1);for(let F=0;F<c;F++){const _=S?t.theta0[F]:T?t.qv0[F]:0,B=t.rho0[F],R=.5*(B+t.rho0[Math.max(0,F-1)])/B,L=.5*(B+t.rho0[Math.min(c-1,F+1)])/B,O=F>0?F-1:0,N=F>1?F-2:0,U=F+1<c?F+1:c-1,I=F+2<c?F+2:c-1,D=F*p,G=d.h[F];let J=-1,Y=0,W=s;for(let X=0;X<l;X++){const $=D+X*s,it=i.nearJ(X-1),Mt=i.nearJ(X+1),et=i.nearJ(X-2),lt=i.nearJ(X+2);if(j&&!(q[X+F*l]|q[it+F*l]|q[Mt+F*l]|q[et+F*l]|q[lt+F*l]|q[X+O*l]|q[X+N*l]|q[X+U*l]|q[X+I*l])){C.fill(0,$,$+s);continue}const xt=(s+1)*(X+l*F),St=s*(X+(l+1)*F),Ct=$;if(g[0]=_n(A[$+i.nearI(-2)],A[$+i.nearI(-1)],A[$],A[$+i.nearI(1)],f[xt]),s>3)g[1]=_n(A[$+i.nearI(-1)],A[$],A[$+1],A[$+2],f[xt+1]),oo(g,2,A,$,$+1,$+2,$+3,f,xt+2,s-3),g[s-1]=_n(A[$+s-3],A[$+s-2],A[$+s-1],A[$+i.nearI(s)],f[xt+s-1]);else for(let V=1;V<s;V++)g[V]=_n(A[$+i.nearI(V-2)],A[$+V-1],A[$+V],A[$+i.nearI(V+1)],f[xt+V]);g[s]=_n(A[$+i.nearI(s-2)],A[$+s-1],A[$+i.nearI(s)],A[$+i.nearI(s+1)],f[xt+s]);const It=Y;Y=W,W=It,J!==X&&oo(v,Y,A,D+et*s,D+it*s,$,D+Mt*s,y,St,s),oo(v,W,A,D+it*s,$,D+Mt*s,D+lt*s,y,St+s,s),J=X+1;const ft=X*s,pe=k[X]===F-1&&F>0;if(o)for(let V=0;V<s;V++){const at=o[ft+V];if(F<at)continue;const vt=$+V,wt=ft+V+Math.max(at,O)*p,se=ft+V+U*p;pe?F===at&&(b[ft+V]=A[vt]):b[ft+V]=_n(A[ft+V+Math.max(at,N)*p],A[wt],A[vt],A[se],x[Ct+V]),M[V]=_n(A[wt],A[vt],A[se],A[ft+V+I*p],x[Ct+p+V])}else pe||oo(b,ft,A,ft+N*p,ft+O*p,$,ft+U*p,x,Ct,s),oo(M,0,A,ft+O*p,$,ft+U*p,ft+I*p,x,Ct+p,s);if(k[X]=F,!o)xw(C,A,$,s,e,j,j||T,f,xt,g,h,y,St,v,Y,W,u,x,Ct,Ct+p,b,ft,M,R,L,G);else if(j)for(let V=0;V<s;V++){if(F<o[ft+V]){C[$+V]=0;continue}const at=M[V],vt=-((f[xt+V+1]*g[V+1]-f[xt+V]*g[V])/h+(y[St+s+V]*v[W+V]-y[St+V]*v[Y+V])/u+(L*x[Ct+p+V]*at-R*x[Ct+V]*b[ft+V])/G),wt=A[$+V]+vt*e;C[$+V]=wt<=0?0:wt,b[ft+V]=at}else for(let V=0;V<s;V++){if(F<o[ft+V]){C[$+V]=_;continue}const at=A[$+V],vt=M[V],wt=-((f[xt+V+1]*(g[V+1]-at)-f[xt+V]*(g[V]-at))/h+(y[St+s+V]*(v[W+V]-at)-y[St+V]*(v[Y+V]-at))/u+(L*x[Ct+p+V]*(vt-at)-R*x[Ct+V]*(b[ft+V]-at))/G),se=at+wt*e;C[$+V]=T&&se<=0?0:se,b[ft+V]=vt}}}}if(!i.wrap)for(let z=0;z<c;z++){const A=r?q0(z):mn(t.theta0[z],t.qv0[z],t.p0[z]);for(let C=0;C<l;C++){const S=C>0&&C<l-1;for(let T=0;T<s;T+=S&&s>1&&T===0?s-1:1){if(o&&z<o[T+C*s])continue;const j=T+C*s+z*p,E=.5*(f[i.uIdx(T,C,z)]+f[i.uIdx(T+1,C,z)]),F=.5*(y[i.vIdx(T,C,z)]+y[i.vIdx(T,C+1,z)]),_=r?Pm(T,C,s,l,z,E,F):null,B=!r&&(E<0&&T===0||E>0&&T===s-1||F<0&&C===0||F>0&&C===l-1);if(!_&&!B)continue;const R=_?{dTheta:0,qScale:1}:Xi(T/Math.max(1,s-1),C/Math.max(1,l-1),d.zc[z]),L=(_?_.theta:t.theta0[z])+R.dTheta,O=Pt(yt(L,t.p0[z]),t.p0[z])*Math.max(A,_&&_.qc+_.qi>0?1:0);m[0][j]=L,m[1][j]=Math.min(O,Math.max(0,(_?_.qv:t.qv0[z])*R.qScale));for(let N=2;N<m.length;N++)m[N][j]=0;_&&(m[2][j]=_.qc,m[3][j]=_.qr,m[4][j]=_.qi,m[5][j]=_.qs)}}}for(let z=0;z<w.length;z++)w[z].set(m[z])}const od=90,vw=180,bw=4e-4,Mw=4e-5,id=.25,kw=.28,qw=.35;function zw(n,t){const{nx:e,ny:a,nz:o}=n,r=t;let i=0,s=e/2|0,l=a/2|0;for(let c=0;c<a;c++)for(let h=0;h<e;h++){let u=0,d=0;for(let f=0;f<o;f++){const y=h+e*(c+a*f),x=r.qc[y]+r.qi[y];if(x>u&&(u=x),f<Math.min(o,12)){const w=r.w[n.wIdx(h,c,f)];w>d&&(d=w)}}const p=u+Math.max(0,d)*2e-5;p>i&&(i=p,s=h,l=c)}return{x:(s+.5)/e,y:(l+.5)/a,intensity:i}}function Aw(n,t,e,a,o=qw){return a?{x:n*(1-o)+e.x*o,y:t*(1-o)+e.y*o}:{x:e.x,y:e.y}}function rd(n,t,e,a){const o=Math.max(.1,Math.min(.45,e*.5));let r=n-o,i=n+o,s=t-o,l=t+o;return r<0&&(i-=r,r=0),i>1&&(r-=i-1,i=1),s<0&&(l-=s,s=0),l>1&&(s-=l-1,l=1),fa({x0:Math.max(0,r),x1:Math.min(1,i),y0:Math.max(0,s),y1:Math.min(1,l),refinement:a>=3?3:2})}function Sw(n){return{x:(n.x0+n.x1)*.5,y:(n.y0+n.y1)*.5}}function Cw(n,t,e){const a=Sw(n),o=Math.max(.001,n.x1-n.x0),r=Math.max(.001,n.y1-n.y0);return Math.abs(t-a.x)>o*id||Math.abs(e-a.y)>r*id}function jw(n,t,e){const a=n.x1-n.x0,o=n.y1-n.y0;return rd(t,e,Math.max(a,o),n.refinement)}function sd(n){return n==="negcg"||n==="poscg"||n==="anvil"||n==="bead"||n==="ribbon"}const sa=class sa{constructor(t){P(this,"grid");P(this,"fields");P(this,"tmp");P(this,"tmpQv");P(this,"tmpQc");P(this,"tmpQr");P(this,"tmpQi",new Float32Array(0));P(this,"tmpQs",new Float32Array(0));P(this,"tmpQg",new Float32Array(0));P(this,"tmpQh",new Float32Array(0));P(this,"tmpNi",new Float32Array(0));P(this,"tmpU");P(this,"tmpV");P(this,"tmpW");P(this,"div");P(this,"qrScratch");P(this,"samp4",new Float32Array(4));P(this,"exner");P(this,"balanced",new t0);P(this,"landMask");P(this,"ground",null);P(this,"plumeCooldown");P(this,"flash");P(this,"lightningActivity");P(this,"stormLightningMemory",[]);P(this,"charge");P(this,"tmpCharge");P(this,"chargeCol");P(this,"kind","cpu");P(this,"vorticityStrength",0);P(this,"hydrostatic","auto");P(this,"radiation",{...ic});P(this,"clockPaused",!1);P(this,"sunHeld",!1);P(this,"midX",0);P(this,"midY",0);P(this,"placed",null);P(this,"time",0);P(this,"stepCount",0);P(this,"vortScratch",new Float32Array(0));P(this,"iceScratch",new Float32Array(0));P(this,"mgLevels",[]);P(this,"lineTmp",new Float64Array(0));P(this,"lastBubbleOpts",{bubbleStrength:3});P(this,"followStorm",!1);P(this,"follower",new Uu);P(this,"single",new Ju);P(this,"stormRoom",null);P(this,"frameU",0);P(this,"frameV",0);P(this,"groundEast",0);P(this,"groundNorth",0);P(this,"heightGrid",null);P(this,"waterGrid",null);P(this,"kindGrid",null);P(this,"tempGrid",null);P(this,"soilGrid",null);P(this,"vegGrid",null);P(this,"openK",null);P(this,"sstC",22);P(this,"nestRect",null);P(this,"child",null);P(this,"nestChild",!1);P(this,"vortices",[]);P(this,"mapDomain","parent");P(this,"nestSurface",null);P(this,"nestSounding",null);P(this,"nestCx",.5);P(this,"nestCy",.5);P(this,"nestHasTrack",!1);P(this,"nestTrackClock",0);P(this,"nestQuietClock",0);P(this,"nestAutoSpawned",!1);P(this,"nestFollowOverride",null);P(this,"upstream",null);P(this,"largeScale",new Zc);P(this,"thermalTick",0);P(this,"slowClock",0);P(this,"thvBelow",new Float64Array(0));P(this,"thvBelow0",new Float64Array(0));P(this,"lookClock",0);P(this,"detail",null);P(this,"stillHills",!1);this.grid=t,this.detail=null,this.fields=xa(t),this.tmp=new Float32Array(0),this.tmpQv=this.tmp,this.tmpQc=this.tmp,this.tmpQr=this.tmp,this.tmpU=this.tmp,this.tmpV=this.tmp,this.tmpW=this.tmp,this.div=this.tmp,this.qrScratch=this.tmp,this.exner=this.tmp,this.landMask=this.tmp,this.plumeCooldown=this.tmp,this.flash=this.tmp,this.lightningActivity=this.tmp,this.charge=this.tmp,this.tmpCharge=this.tmp,this.chargeCol=this.tmp,this.allocWork()}get place(){const{grid:t,midX:e,midY:a}=this,o=this.placed;if(o&&o.grid===t&&o.midX===e&&o.midY===a)return o.place;const r=Gn(t,e,a);return this.placed={grid:t,midX:e,midY:a,place:r},r}allocWork(){const t=this.grid,e=t.n;this.tmp=new Float32Array(e),this.tmpQv=new Float32Array(e),this.tmpQc=new Float32Array(e),this.tmpQr=new Float32Array(e),this.tmpQi=new Float32Array(e),this.tmpQs=new Float32Array(e),this.tmpQg=new Float32Array(e),this.tmpQh=new Float32Array(e),this.tmpNi=new Float32Array(e),this.tmpU=new Float32Array(t.nu),this.tmpV=new Float32Array(t.nv),this.tmpW=new Float32Array(t.nw),this.div=new Float32Array(e),this.qrScratch=new Float32Array(e),this.exner=new Float32Array(t.nz),this.exner.fill(1),this.landMask=Po(t.nx,t.ny),this.ground=null,this.plumeCooldown=new Float32Array(t.nx*t.ny),this.flash=new Float32Array(t.nx*t.ny),this.lightningActivity=new Float32Array(t.nx*t.ny),this.charge=new Float32Array(e),this.tmpCharge=new Float32Array(e),this.chargeCol=new Float32Array(t.nx*t.ny),this.vortScratch=new Float32Array(t.n*3),this.iceScratch=new Float32Array(t.n),this.buildMg()}refreshLandMask(){af(),this.landMask=Po(this.grid.nx,this.grid.ny,Gt().marine,this.waterGrid)}get displayGrid(){return this.child?this.child.grid:this.grid}get displayFields(){return this.child?this.child.fields:this.fields}get viewGrid(){return this.viewSolver.grid}get viewFields(){return this.viewSolver.fields}get viewSolver(){return this.mapDomain==="nest"&&this.child?this.child:this}setMapDomain(t){this.mapDomain=t}get displayOpenK(){return(this.child??this).openK}get viewOpenK(){return this.viewSolver.openK}prepareView(){const t=this.viewSolver;xl(t.openK,t.grid.nx),wl(t.heightGrid,t.waterGrid,t.sstC,{kind:t.kindGrid,temp:t.tempGrid,soil:t.soilGrid,veg:t.vegGrid})}refreshExner(){const t=this.grid.nz,e=this.fields.p0;for(let a=0;a<t;a++)this.exner[a]=Xt(e[a])}rebuild(t,e,a){this.grid=t,this.detail=null,this.fields=xa(t),this.time=0,this.stepCount=0,this.groundEast=0,this.groundNorth=0,this.thermalTick=0,this.lastBubbleOpts={...a},this.allocWork(),this.prepareSurface(a.surface,e),Ki(t,e,this.fields,ka(a)?{...a,bubbleStrength:0}:a),this.meetLargeScale(a),this.installBoundarySoundings(e,a),this.finishSurface(a.surface,e,a),this.refreshLandMask(),this.refreshExner(),this.followStorm&&this.enterFrame()}reset(t,e){this.time=0,this.stepCount=0,this.groundEast=0,this.groundNorth=0,this.thermalTick=0,this.ground=null,this.slowClock=0;const a=e.synoptic??this.lastBubbleOpts.synoptic;this.lastBubbleOpts={...e,synoptic:a},this.prepareSurface(this.lastBubbleOpts.surface,t),Ki(this.grid,t,this.fields,ka(e)?{...this.lastBubbleOpts,bubbleStrength:0}:this.lastBubbleOpts),this.meetLargeScale(e),this.installBoundarySoundings(t,this.lastBubbleOpts),this.finishSurface(this.lastBubbleOpts.surface,t,this.lastBubbleOpts),this.refreshLandMask(),this.plumeCooldown.fill(0),this.flash.fill(0),this.lightningActivity.fill(0),this.stormLightningMemory=[],this.charge.fill(0),this.chargeCol.fill(0),this.refreshExner(),this.followStorm&&this.enterFrame()}meetLargeScale(t){this.nestChild||(t.largeScale&&!this.grid.wrap?xr(t.largeScale,!0):Hc(),this.largeScale.begin(this.grid,this.fields))}followLargeScale(){Xc(this.time),this.largeScale.follow(this.grid,this.fields)}setFollowStorm(t){t!==this.followStorm&&(t?(this.enterFrame(),this.followStorm=!0):(this.applyFrameToWinds(!1),this.frameU=0,this.frameV=0,this.child&&(this.child.frameU=this.child.frameV=0),this.followStorm=!1))}enterFrame(){const t=Nu(this.fields.u0,this.fields.v0,this.grid.lv);this.frameU=t.u,this.frameV=t.v,this.follower.reset(t),this.applyFrameToWinds(!0)}moveFrame(t,e){t===0&&e===0||(this.frameU+=t,this.frameV+=e,this.shiftWinds(-t,-e),en(-this.frameU,-this.frameV))}columnLift(){const{nx:t,ny:e,nz:a}=this.grid,o=this.fields.w,r=t*e,i=new Float32Array(r);for(let s=1;s<a;s++){const l=s*r;for(let c=0;c<r;c++)o[l+c]>i[c]&&(i[c]=o[l+c])}return i}findStorm(t){if(this.nestChild)return;const e=this.single;if(this.stormRoom=null,!!e.works(this.grid,t)){if(e.due(this.time)){const a=this.columnLift();e.look(this.time,this.grid,o=>a[o],this.frameOffset())}this.stormRoom=e.room(this.time,this.grid,this.frameOffset())}}setStormRoom(t){this.stormRoom=t}steerFrame(){if(!this.follower.due(this.time))return;const t=this.columnLift(),e=this.follower.steer(this.time,this.grid,a=>t[a],this.frameVelocity(),this.frameOffset());this.moveFrame(e.u,e.v)}setVortices(t){const e=this.nestRect;if(!this.child||!e){this.vortices=t;return}this.vortices=[];const a=Math.min(e.x0,e.x1)*this.grid.xExtent,o=Math.min(e.y0,e.y1)*this.grid.yExtent;this.child.vortices=t.map(r=>({...r,x:r.x-a,y:r.y-o,topX:r.topX-a,topY:r.topY-o}))}frameVelocity(){return{u:this.frameU,v:this.frameV}}getFollowStorm(){return this.followStorm}frameOffset(){return{east:this.groundEast,north:this.groundNorth}}groundCoverOffset(){return(this.child??this).frameOffset()}applyFrameToWinds(t){const e=t?-1:1,a=e*this.frameU,o=e*this.frameV;a===0&&o===0||(this.shiftWinds(a,o),this.nestChild||en(t?-this.frameU:0,t?-this.frameV:0))}shiftWinds(t,e){const a=this.fields,o=this.grid.nz;for(let r=0;r<o;r++)a.u0[r]+=t,a.v0[r]+=e;for(let r=0;r<a.u.length;r++)a.u[r]+=t;for(let r=0;r<a.v.length;r++)a.v[r]+=e;nc(a,t,e),this.child&&(this.child.shiftWinds(t,e),this.child.frameU=this.frameU,this.child.frameV=this.frameV)}installBoundarySoundings(t,e){this.nestChild||(Ia(e.boundaries??Ba(t),this.grid.lv,t),this.followStorm?en(-this.frameU,-this.frameV):en(0,0),this.upstream=new Ru(this.grid,this.fields))}setBoundarySoundings(t){if(this.nestChild)return;const e=this.nestSounding??t.west??Ba([]).west;Ia(t,this.grid.lv,e.length?e:t.west,this.upstream),this.lastBubbleOpts={...this.lastBubbleOpts,boundaries:t},this.followStorm&&en(-this.frameU,-this.frameV)}setSynoptic(t){const e=Gt();$i(t),F0(this.grid,this.fields,e,Gt()),this.lastBubbleOpts={...this.lastBubbleOpts,synoptic:t},this.refreshLandMask()}setRadiation(t){this.radiation={...this.radiation,...t},this.radiation.month<1&&(this.radiation.month=1),this.radiation.month>12&&(this.radiation.month=12),this.radiation.latitudeDeg=Math.max(-90,Math.min(90,this.radiation.latitudeDeg)),this.radiation.solarHour=(this.radiation.solarHour%24+24)%24,this.child&&this.child.setRadiation(this.radiation)}setSolarHour(t){const e=(t%24+24)%24,a=Math.abs(e-this.radiation.solarHour);Math.min(a,24-a)>.5&&(this.ground=null),this.radiation.solarHour=e}getSolarStatus(){return cc(this.radiation)}respawnBubble(t){const e=ct(),a=zt().enableBubbleScale,o=((t==null?void 0:t.bubbleStrength)??this.lastBubbleOpts.bubbleStrength??3)*(a?e.bubbleStrengthScale:1),r=((t==null?void 0:t.bubbleRadiusFrac)??this.lastBubbleOpts.bubbleRadiusFrac??.18)*(a?e.bubbleRadiusScale:1),i={...this.lastBubbleOpts,...t,bubbleAt:t==null?void 0:t.bubbleAt,bubbleStrength:Math.max(.5,o),bubbleRadiusFrac:Math.max(.05,Math.min(.45,r))};this.lastBubbleOpts=i,this.releaseBubble(i)}stir(t){const e=this.grid;let a=zr(e,this.fields,t,this.heightGrid);this.fillHills();const o=this.child,r=this.nestRect;return!o||!r||(a=zr(o.grid,o.fields,t,o.heightGrid,{x:(t.at.x-r.x0)*e.xExtent,y:(t.at.y-r.y0)*e.yExtent})||a,o.fillHills()),a}releaseBubble(t){const e=this.grid,a=ir(e,t,this.heightGrid);wa(e,this.fields,t,a),this.fillHills();const o=this.child,r=this.nestRect;!o||!r||(wa(o.grid,o.fields,t,{...a,cx:a.cx-r.x0*e.xExtent,cy:a.cy-r.y0*e.yExtent}),o.fillHills())}step(t){var b,k,M;if(t<=0)return;const{dx:e,dy:a,dz:o,lv:r}=this.grid,i=this.fields,s=Math.min(e,a),l=this.hydrostatic==="on"||this.hydrostatic==="auto"&&s>4e3,c=ct(),h=zt(),u=l?s:Math.min(s,o),d=.5*Math.max(.5,Math.min(1.5,c.cflSafety));let p=As(i.u,1e9);const f=As(i.v,1e9);f>p&&(p=f);let y=1;l||(y=As(i.w,1e9));const x=Math.min(120,l?Math.max(p,1):Math.max(p,y,1));let w=Math.max(.001,d*u/x);!r.even&&!l&&(w=Math.max(.001,Math.min(w,d/Pw(this.grid,i.w))));let m=Math.max(1,Math.ceil(t/w));m>400&&(m=400);const g=Math.min(w,t/m);this.refreshBalancedEnvironment(),this.stillHills=l;const v=l?null:T0(this.grid,i,this.vortices);this.findStorm(l);for(let q=0;q<m;q++){l?(pw(this.grid,this.fields,g,this.tmpU,this.tmpV,this.radiation.latitudeDeg,this.openK,this.balanced.theta,this.balanced.qv),this.applyTerrainKinematics(g),this.applyTerrain(g),zy(this.grid,this.fields,g,this.balanced.theta,this.balanced.qv,this.openK),this.grid.wrap||ju(this.grid,this.fields,g,this.openK),this.advectScalars(g)):(h.enableBuoyancy&&this.applyBuoyancy(g),ts(this.grid,this.fields,g,this.radiation.latitudeDeg,this.openK),v&&Lm(this.grid,i,v,g),this.advectVelocity(g),this.applyTerrainKinematics(g),this.project(g),this.applyTerrain(g),this.advectScalars(g),!this.nestChild&&!this.grid.wrap&&Ry(this.grid,this.fields,((b=this.upstream)==null?void 0:b.thermalSwing)??0,this.openK),Fo(this.grid,this.fields,this.openK),y2(this.grid,this.fields,g,this.openK));const z=8;let A=g;const C=va(this.radiation,this.place);for(;A>1e-6;){const S=A>z?z:A;jy(this.grid,this.fields,this.exner,this.openK,S),h.enableWarmRain&&qm(this.grid,this.fields,S,this.qrScratch,this.exner,this.openK),h.enableColdMicro&&gm(this.grid,this.fields,S,this.exner,this.iceScratch,C,this.openK),A-=S}if(this.slowClock+=g,this.slowClock>=sa.SLOW_DT||q===m-1){const S=this.slowClock;if(this.slowClock=0,h.enableRadiation){const T=this.surfaceContext();if(this.ground??(this.ground=Fc(this.grid,this.fields,T)),ku(this.grid,this.fields,S,T,this.ground),(k=this.upstream)==null||k.step(S,T,h.enableProfileNudge),this.grid.wrap&&!this.nestChild&&h.enableProfileNudge){const j=Zu(this.grid,this.fields,((M=this.upstream)==null?void 0:M.mean)??null,S);Zx(this.grid,this.fields,j,this.openK)}l||Oy(this.grid,this.fields,S,this.ground.sh,this.ground.zi,this.thermalTick++,this.openK)}l&&!this.nestChild&&sw(this.grid,this.fields,S,this.openK,this.balanced.lift),!this.nestChild&&h.enableSynoptic&&(Xl(S),this.lookForFronts(S)),this.nestChild||this.followLargeScale(),h.enableCharge&&this.updateCharge(S)}this.enforceMoistureBounds(),h.enableProfileNudge&&Fu(this.grid,this.fields,g),h.enableSponge&&(this.applySponge(g),this.nestChild||Ey(this.grid,i.w,g,zu(this.grid,l),c.spongeStrength)),this.stormRoom&&wx(this.grid,i,this.stormRoom,g,this.openK),this.applyTerrain(g),!this.nestChild&&!this.clockPaused&&(this.radiation.solarHour=hc(this.radiation.solarHour,g,this.radiation.diurnalSpeed)),this.time+=g,this.stepCount++,this.followStorm&&(this.groundEast+=this.frameU*g,this.groundNorth+=this.frameV*g)}this.followStorm&&this.steerFrame(),this.nestChild||this.updateStormNest(t),this.stepNest(t)}surfaceContext(){return{landMask:this.landMask,height:this.heightGrid,openK:this.openK,soil:this.soilGrid,veg:this.vegGrid,kind:this.kindGrid,waterTemp:this.tempGrid,radiation:this.radiation,place:this.place,sunHeld:this.nestChild?this.sunHeld:this.clockPaused,frameU:this.frameU,frameV:this.frameV}}get surfaceState(){return this.ground}getNestRect(){return this.nestRect?{...this.nestRect}:null}getNestInfo(){const t=this.nestRect,e=this.child;return!t||!e?null:{x0:t.x0,y0:t.y0,x1:t.x1,y1:t.y1,refinement:t.refinement,nx:e.grid.nx,ny:e.grid.ny,xExtent:e.grid.xExtent,yExtent:e.grid.yExtent}}getNestFollow(){return this.nestFollowEnabled()}setNestFollow(t){this.nestFollowOverride=t}applyBuoyancy(t){const{nx:e,ny:a,nz:o}=this.grid,r=this.fields,i=this.openK,s=Nt*ct().buoyancyScale,l=zt().enableColdPool?ct().coldPoolStrength:0,c=this.balanced.theta,h=this.balanced.qv,{theta:u,qv:d,qc:p,qr:f,qi:y,qs:x,qg:w,qh:m,w:g}=r,v=e*a;this.thvBelow.length!==v&&(this.thvBelow=new Float64Array(v),this.thvBelow0=new Float64Array(v));const b=this.thvBelow,k=this.thvBelow0;for(let M=0;M<v;M++)b[M]=u[M]*(1+.608*d[M]),k[M]=c[M]*(1+.608*h[M]);for(let M=1;M<o;M++){const q=M*v;for(let z=0;z<v;z++){const A=q+z,C=u[A]*(1+.608*d[A]),S=c[A]*(1+.608*h[A]),T=.5*(k[z]+S),j=.5*(b[z]+C);if(b[z]=C,k[z]=S,i&&M<=i[z])continue;const E=A-v,F=.5*(p[E]+p[A]),_=.5*(f[E]+f[A]),B=.5*(y[E]+y[A]+x[E]+x[A]+w[E]+w[A]+m[E]+m[A]),R=s*((j-T)/Math.max(1,T)-F-_*l-B*l);g[A]+=R*t}}}lookForFronts(t){this.lookClock+=t,!(this.lookClock<Jl||!Hi())&&(Yl(B1(this.grid,this.fields,this.openK),this.lookClock),this.lookClock=0)}refreshBalancedEnvironment(){const t=zt();this.balanced.refresh(this.grid,this.fields,!this.nestChild&&(t.enableSynoptic||t.enableFronts),this.nestChild)}sampleQuad(t,e,a,o,r,i,s){const{nx:l,ny:c,nz:h}=this.grid,u=r<0?0:r>l-1.001?l-1.001:r,d=i<0?0:i>c-1.001?c-1.001:i,p=s<0?0:s>h-1.001?h-1.001:s,f=u|0,y=d|0,x=p|0,w=f+1<l?f+1:l-1,m=y+1<c?y+1:c-1,g=x+1<h?x+1:h-1,v=u-f,b=d-y,k=p-x,M=l*c,q=y*l,z=m*l,A=x*M,C=g*M,S=A+q+f,T=A+q+w,j=A+z+f,E=A+z+w,F=C+q+f,_=C+q+w,B=C+z+f,R=C+z+w,L=1-v,O=1-b,N=1-k,U=this.samp4,I=t[S]*L+t[T]*v,D=t[j]*L+t[E]*v,G=t[F]*L+t[_]*v,J=t[B]*L+t[R]*v;U[0]=(I*O+D*b)*N+(G*O+J*b)*k;const Y=e[S]*L+e[T]*v,W=e[j]*L+e[E]*v,X=e[F]*L+e[_]*v,$=e[B]*L+e[R]*v;U[1]=(Y*O+W*b)*N+(X*O+$*b)*k;const it=a[S]*L+a[T]*v,Mt=a[j]*L+a[E]*v,et=a[F]*L+a[_]*v,lt=a[B]*L+a[R]*v;U[2]=(it*O+Mt*b)*N+(et*O+lt*b)*k;const xt=o[S]*L+o[T]*v,St=o[j]*L+o[E]*v,Ct=o[F]*L+o[_]*v,It=o[B]*L+o[R]*v;U[3]=(xt*O+St*b)*N+(Ct*O+It*b)*k}sampleField(t,e,a,o){const{nx:r,ny:i,nz:s,wrap:l}=this.grid,c=l?e-r*Math.floor(e/r):e<0?0:e>r-1.001?r-1.001:e,h=l?a-i*Math.floor(a/i):a<0?0:a>i-1.001?i-1.001:a,u=o<0?0:o>s-1.001?s-1.001:o,d=Math.min(r-1,c|0),p=Math.min(i-1,h|0),f=u|0,y=Ot(d+1,r,l),x=Ot(p+1,i,l),w=f+1<s?f+1:s-1,m=c-d,g=h-p,v=u-f,b=r*i,k=p*r,M=x*r,q=f*b,z=w*b,A=t[q+k+d],C=t[q+k+y],S=t[q+M+d],T=t[q+M+y],j=t[z+k+d],E=t[z+k+y],F=t[z+M+d],_=t[z+M+y],B=A*(1-m)+C*m,R=S*(1-m)+T*m,L=j*(1-m)+E*m,O=F*(1-m)+_*m;return(B*(1-g)+R*g)*(1-v)+(L*(1-g)+O*g)*v}sampleU(t,e,a){const o=this.grid,r=o.nx+1,i=Math.min(r-1.001,Math.max(0,t)),s=Math.min(o.ny-1.001,Math.max(0,e)),l=Math.min(o.nz-1.001,Math.max(0,a)),c=Math.floor(i),h=Math.floor(s),u=Math.floor(l),d=Math.min(r-1,c+1),p=Math.min(o.ny-1,h+1),f=Math.min(o.nz-1,u+1),y=i-c,x=s-h,w=l-u,m=this.fields.u,g=h*r,v=p*r,b=u*r*o.ny,k=f*r*o.ny,M=m[b+g+c],q=m[b+g+d],z=m[b+v+c],A=m[b+v+d],C=m[k+g+c],S=m[k+g+d],T=m[k+v+c],j=m[k+v+d],E=M*(1-y)+q*y,F=z*(1-y)+A*y,_=C*(1-y)+S*y,B=T*(1-y)+j*y,R=E*(1-x)+F*x,L=_*(1-x)+B*x;return R*(1-w)+L*w}sampleV(t,e,a){const o=this.grid,r=o.ny+1,i=Math.min(o.nx-1.001,Math.max(0,t)),s=Math.min(r-1.001,Math.max(0,e)),l=Math.min(o.nz-1.001,Math.max(0,a)),c=Math.floor(i),h=Math.floor(s),u=Math.floor(l),d=Math.min(o.nx-1,c+1),p=Math.min(r-1,h+1),f=Math.min(o.nz-1,u+1),y=i-c,x=s-h,w=l-u,m=this.fields.v,g=o.nx,v=h*g,b=p*g,k=g*r,M=u*k,q=f*k,z=m[M+v+c],A=m[M+v+d],C=m[M+b+c],S=m[M+b+d],T=m[q+v+c],j=m[q+v+d],E=m[q+b+c],F=m[q+b+d],_=z*(1-y)+A*y,B=C*(1-y)+S*y,R=T*(1-y)+j*y,L=E*(1-y)+F*y,O=_*(1-x)+B*x,N=R*(1-x)+L*x;return O*(1-w)+N*w}sampleW(t,e,a){const o=this.grid,r=o.nz+1,i=Math.min(o.nx-1.001,Math.max(0,t)),s=Math.min(o.ny-1.001,Math.max(0,e)),l=Math.min(r-1.001,Math.max(0,a)),c=Math.floor(i),h=Math.floor(s),u=Math.floor(l),d=Math.min(o.nx-1,c+1),p=Math.min(o.ny-1,h+1),f=Math.min(r-1,u+1),y=i-c,x=s-h,w=l-u,m=this.fields.w,g=o.nx,v=h*g,b=p*g,k=g*o.ny,M=u*k,q=f*k,z=m[M+v+c],A=m[M+v+d],C=m[M+b+c],S=m[M+b+d],T=m[q+v+c],j=m[q+v+d],E=m[q+b+c],F=m[q+b+d],_=z*(1-y)+A*y,B=C*(1-y)+S*y,R=T*(1-y)+j*y,L=E*(1-y)+F*y,O=_*(1-x)+B*x,N=R*(1-x)+L*x;return O*(1-w)+N*w}clearMask(){const t=this.grid.clearAir;return t?(this.detail??(this.detail=new Ff(this.grid,t)),this.detail.follow(this.fields,this.openK),this.detail):null}advectVelocity(t){yw(this.grid,this.fields,t,this.tmpU,this.tmpV,this.tmpW,this.openK,!this.nestChild,this.clearMask()),!this.nestChild&&!this.grid.wrap&&ju(this.grid,this.fields,t,this.openK)}advectScalars(t){gw(this.grid,this.fields,t,{th:this.tmp,qv:this.tmpQv,qc:this.tmpQc,qr:this.tmpQr,qi:this.tmpQi,qs:this.tmpQs,qg:this.tmpQg,qh:this.tmpQh,ni:this.tmpNi},this.openK,!this.nestChild)}buildMg(){const t=[];let e=this.grid.nx,a=this.grid.ny;const o=this.grid.nz,r=this.grid.xExtent,i=this.grid.yExtent;let s=this.grid.dx,l=this.grid.dy;for(;;){const c=e*a*o,h=t.length===0;if(t.push({nx:e,ny:a,nz:o,dx:s,dy:l,n:c,p:h?null:new Float32Array(c),rhs:h?null:new Float32Array(c),resid:new Float32Array(c)}),Math.min(e,a)<=16)break;const u=e>>1,d=a>>1;if(u<8||d<8)break;e=u,a=d,s=r/e,l=i/a}this.mgLevels=t}setLids(){const{nx:t,ny:e,nz:a}=this.grid,o=this.fields.w,r=this.openK,i=this.heightGrid,s=t*e;for(let l=0;l<e;l++){const c=l*t,h=a*s+c;for(let u=0;u<t;u++){const d=c+u;(!r||!i||i[d]<=.001)&&(o[c+u]=0),o[h+u]=0}}}fillDivergence(t){const e=this.grid,{nx:a,ny:o,nz:r,dx:i,dy:s,lv:l}=e,c=this.fields,h=this.div,u=this.openK,d=a*o,p=a+1,f=o+1,y=1/i,x=1/s;let w=0;for(let m=0;m<r;m++){const g=1/l.h[m],v=c.rho0[m],b=c.rho0w[m],k=c.rho0w[m+1],M=m*d,q=m*p*o,z=m*a*f,A=m*d,C=(m+1)*d;for(let S=0;S<o;S++){const T=q+S*p,j=z+S*a,E=z+(S+1)*a,F=A+S*a,_=C+S*a,B=M+S*a;for(let R=0;R<a;R++){if(u&&m<u[R+S*a]){h[B+R]=0;continue}const L=v*(c.u[T+R+1]-c.u[T+R])*y,O=v*(c.v[E+R]-c.v[j+R])*x,N=(k*c.w[_+R]-b*c.w[F+R])*g,U=L+O+N,I=U<0?-U:U;I>w&&(w=I),h[B+R]=U*t}}}return w}smoothLevel(t,e,a,o){if(!this.grid.lv.even){this.smoothColumns(t,e,a,o);return}const{nx:r,ny:i,nz:s,dx:l,dy:c}=t,h=this.grid.wrap,u=l*l,d=c*c,p=this.grid.dz*this.grid.dz,f=this.fields.rho0,y=this.fields.rho0w,x=r*i;for(let w=0;w<o;w++)for(let m=0;m<s;m++){const g=f[m],v=y[m],b=y[m+1],M=1/(2*g/u+2*g/d+b/p+v/p),q=g/u,z=g/d,A=b/p,C=v/p,S=m*x,T=m<s-1?(m+1)*x:S,j=m>0?(m-1)*x:S;if(r>2&&i>2)for(let F=1;F<i-1;F++){const _=S+F*r,B=_+r,R=_-r,L=T+F*r,O=j+F*r;for(let N=1;N<r-1;N++){const U=_+N,I=q*(e[U+1]+e[U-1])+z*(e[B+N]+e[R+N])+A*e[L+N]+C*e[O+N];e[U]=(I-a[U])*M}}const E=(F,_)=>{const B=Ot(F+1,r,h),R=Ot(F-1,r,h),L=Ot(_+1,i,h),O=Ot(_-1,i,h),N=S+_*r+F,U=q*(e[S+_*r+B]+e[S+_*r+R])+z*(e[S+L*r+F]+e[S+O*r+F])+A*e[T+_*r+F]+C*e[j+_*r+F];e[N]=(U-a[N])*M};for(let F=0;F<r;F++)E(F,0),i>1&&E(F,i-1);for(let F=1;F<i-1;F++)E(0,F),r>1&&E(r-1,F)}}smoothColumns(t,e,a,o){const{nx:r,ny:i,nz:s,dx:l,dy:c}=t,h=this.grid.wrap,u=r*i,d=hr(this.grid.lv,this.fields.rho0,this.fields.rho0w,l,c);this.lineTmp.length<r*s&&(this.lineTmp=new Float64Array(r*s));const p=this.lineTmp;for(let f=0;f<o;f++)for(let y=0;y<i;y++){const x=y*r,w=Ot(y+1,i,h)*r,m=Ot(y-1,i,h)*r;for(let g=0;g<2;g++){for(let v=0;v<s;v++){const b=v*u+x,k=v*u+w,M=v*u+m,{ax:q,ay:z,below:A,inv:C}=d,S=v*r;for(let T=y+g&1;T<r;T+=2){const j=T+1<r?T+1:h?0:T,E=T>0?T-1:h?r-1:T,F=q[v]*(e[b+j]+e[b+E])+z[v]*(e[k+T]+e[M+T])-a[b+T];p[S+T]=(v>0?F+A[v]*p[S-r+T]:F)*C[v]}}for(let v=s-1;v>=0;v--){const b=v*u+x,k=d.up[v];for(let M=y+g&1;M<r;M+=2)e[b+M]=v<s-1?p[v*r+M]+k*e[b+u+M]:p[v*r+M]}}}}residualLevel(t,e,a,o){const{nx:r,ny:i,nz:s,dx:l,dy:c}=t,{wrap:h,lv:u}=this.grid,d=l*l,p=c*c,f=this.fields.rho0,y=this.fields.rho0w,x=r*i;for(let w=0;w<s;w++){const m=f[w],g=y[w],b=y[w+1]/(u.h[w]*u.hw[w+1]),k=g/(u.h[w]*u.hw[w]),M=2*m/d+2*m/p+b+k,q=m/d,z=m/p,A=w*x,C=w<s-1?(w+1)*x:A,S=w>0?(w-1)*x:A;for(let T=0;T<i;T++){const j=Ot(T+1,i,h),E=Ot(T-1,i,h);for(let F=0;F<r;F++){const _=Ot(F+1,r,h),B=Ot(F-1,r,h),R=A+T*r+F,L=q*(e[A+T*r+_]+e[A+T*r+B])+z*(e[A+j*r+F]+e[A+E*r+F])+b*e[C+T*r+F]+k*e[S+T*r+F];o[R]=a[R]-L+M*e[R]}}}}restrictResidual(t,e){const a=e.rhs,o=e.resid;a.fill(0),o.fill(0);const{nx:r,ny:i,nz:s}=t,l=e.nx,c=e.ny,h=r*i,u=l*c,d=t.resid;for(let p=0;p<s;p++){const f=p*h,y=p*u;for(let x=0;x<i;x++){const w=x>>1<c?x>>1:c-1,m=f+x*r,g=y+w*l;for(let v=0;v<r;v++){const b=v>>1<l?v>>1:l-1,k=g+b;a[k]+=d[m+v],o[k]+=1}}}for(let p=0;p<e.n;p++)a[p]=o[p]>0?a[p]/o[p]:0}prolongAdd(t,e,a){const o=t.p,r=this.grid.wrap,{nx:i,ny:s,nz:l}=a,c=t.nx,h=t.ny,u=i*s,d=c*h;for(let p=0;p<l;p++){const f=p*u,y=p*d;for(let x=0;x<s;x++){const w=x*.5;let m=w|0,g=w-m;m>=h-1&&(m=h-1,r||(g=0));const v=Ot(m+1,h,r),b=y+m*c,k=y+v*c,M=f+x*i,q=1-g;for(let z=0;z<i;z++){const A=z*.5;let C=A|0,S=A-C;C>=c-1&&(C=c-1,r||(S=0));const T=Ot(C+1,c,r),j=1-S;e[M+z]+=o[b+C]*j*q+o[b+T]*S*q+o[k+C]*j*g+o[k+T]*S*g}}}}vcycle(t){const e=this.mgLevels[t],a=t===0?this.fields.p:e.p,o=t===0?this.div:e.rhs;if(t===this.mgLevels.length-1){t>0&&a.fill(0),this.smoothLevel(e,a,o,8);return}const i=Math.max(1,Math.round(Dc(this.grid.lv.plan)/4));this.smoothLevel(e,a,o,i),this.residualLevel(e,a,o,e.resid);const s=this.mgLevels[t+1];this.restrictResidual(e,s),s.p.fill(0),this.vcycle(t+1),this.prolongAdd(s,a,e),this.smoothLevel(e,a,o,i)}correctVelocity(t){const e=this.grid,{nx:a,ny:o,nz:r,dx:i,dy:s,lv:l}=e,c=this.fields,h=c.p,u=this.openK,d=a*o,p=a+1,f=o+1,y=t/i,x=t/s;for(let w=0;w<r;w++){const m=w*d,g=w*p*o,v=w*a*f;for(let b=0;b<o;b++){const k=m+b*a,M=g+b*p;for(let q=e.wrap?0:1;q<a;q++){const z=e.nearI(q-1);if(u&&(w<u[q+b*a]||w<u[z+b*a])){c.u[M+q]=0;continue}c.u[M+q]-=(h[k+q]-h[k+z])*y}}for(let b=e.wrap?0:1;b<o;b++){const k=e.nearJ(b-1),M=m+b*a,q=m+k*a,z=v+b*a;for(let A=0;A<a;A++){if(u&&(w<u[A+b*a]||w<u[A+k*a])){c.v[z+A]=0;continue}c.v[z+A]-=(h[M+A]-h[q+A])*x}}}for(let w=1;w<r;w++){const m=t/l.hw[w],g=w*d,v=(w-1)*d,b=w*d;for(let k=0;k<o;k++){const M=g+k*a,q=v+k*a,z=b+k*a;for(let A=0;A<a;A++){if(u&&w<=u[A+k*a]){w<u[A+k*a]&&(c.w[z+A]=0);continue}c.w[z+A]-=(h[M+A]-h[q+A])*m}}}kn(e,c.u,c.v),qa(this.grid,this.fields,this.openK,this.stillHills)}fillCoarseDivergence(t,e){const a=this.fields,o=this.grid.nx,r=this.grid.ny,{nx:i,ny:s,nz:l,dx:c,dy:h}=t,u=t.rhs,d=o+1,p=r+1,f=o*r,y=a.u,x=a.v,w=a.w,m=1/c,g=1/h,v=d,b=o,k=o*p;for(let M=0;M<l;M++){const q=1/this.grid.lv.h[M],z=a.rho0[M],A=a.rho0w[M],C=a.rho0w[M+1],S=M*v*r,T=M*k,j=M*f,E=(M+1)*f,F=M*i*s;for(let _=0;_<s;_++){const B=_*2,R=B+1<r?B+1:B,L=B+2<=r?B+2:r,O=F+_*i,N=S+B*v,U=S+R*v,I=T+B*b,D=T+L*b,G=j+B*o,J=j+R*o,Y=E+B*o,W=E+R*o;for(let X=0;X<i;X++){const $=X*2,it=$+1<o?$+1:$,Mt=.5*(y[N+$]+y[U+$]),et=.5*(y[N+$+2]+y[U+$+2]),lt=.5*(x[I+$]+x[I+it]),xt=.5*(x[D+$]+x[D+it]),St=.25*(w[G+$]+w[G+it]+w[J+$]+w[J+it]),Ct=.25*(w[Y+$]+w[Y+it]+w[W+$]+w[W+it]);u[O+X]=(z*(et-Mt)*m+z*(xt-lt)*g+(C*Ct-A*St)*q)*e}}}}project(t){const e=1/Math.max(1e-6,t);this.setLids();const a=this.mgLevels;if(a.length>1&&a[0].nx>=48&&a[0].ny>=48&&(a[0].nx&1)===0&&(a[0].ny&1)===0){const r=a[1];this.fillCoarseDivergence(r,e),r.p.fill(0),this.vcycle(1),this.fields.p.fill(0),this.prolongAdd(r,this.fields.p,a[0])}const o=this.fillDivergence(e);if(this.vcycle(0),this.correctVelocity(t),this.setLids(),o>.05){const r=this.fillDivergence(e);if(r>.05&&r>.5*o){const i=this.tmp;i.set(this.fields.p),this.fields.p.fill(0),this.vcycle(0),this.correctVelocity(t);const s=this.fields.p;for(let l=0;l<s.length;l++)s[l]+=i[l];this.setLids()}}}enforceMoistureBounds(){const t=this.grid,e=this.fields,{nx:a,ny:o,nz:r,lv:i}=t,s=Math.max(.05,Math.min(.6,ct().qvFloorFrac)),l=Math.min(r-1,Math.ceil(i.faceOf(3500))),c=z0(e);for(let h=0;h<r;h++){const u=h<=l?Math.max(1e-6,e.qv0[h]*s):0,d=e.p0[h],p=Xt(d);for(let f=h*a*o,y=f+a*o;f<y;f++){const x=e.theta[f]*p;if(!Fi(e.qv[f],x,d,1)){const w=Math.max(1e-6,Pt(x,d));e.qv[f]>w*c&&(e.qv[f]=w*c)}u>0&&e.qv[f]<u&&e.qc[f]+e.qr[f]+e.qi[f]+e.qs[f]+e.qg[f]+e.qh[f]<5e-4&&(e.qv[f]=u),e.qv[f]<0&&(e.qv[f]=0)}}}applySponge(t){const e=this.grid,{nx:a,ny:o,nz:r}=e,i=this.fields,s=ct().spongeStrength,l=e.lv.rung(.75);for(let h=l;h<r;h++){const u=e.lv.underLid(h),d=1-Math.exp(-.05*u*u*t*s);for(let p=0;p<o;p++){for(let f=0;f<a;f++){const y=e.idx(f,p,h);i.theta[y]+=(i.theta0[h]-i.theta[y])*d*.5,i.qv[y]+=(i.qv0[h]-i.qv[y])*d*.5,i.qv[y]<0&&(i.qv[y]=0)}for(let f=0;f<=a;f++){const y=e.uIdx(f,p,h);i.u[y]+=(i.u0[h]-i.u[y])*d}}for(let p=0;p<=o;p++)for(let f=0;f<a;f++){const y=e.vIdx(f,p,h);i.v[y]+=(i.v0[h]-i.v[y])*d}for(let p=0;p<o;p++)for(let f=0;f<a;f++)i.w[e.wIdx(f,p,h)]*=1-d,i.w[e.wIdx(f,p,h+1)]*=1-d}const c=e.wrap?0:Math.min(2,Math.max(1,Math.floor(Math.min(a,o)/32)));for(let h=0;h<o;h++)for(let u=0;u<a;u++){const d=Math.min(u,a-1-u),p=Math.min(h,o-1-h),f=Math.min(d,p);if(f>=c)continue;const y=1-f/c,x=Math.min(.45,.06*y*y*t*s);if(!(x<=0)){for(let w=0;w<r;w++)if(i.w[e.wIdx(u,h,w)]*=1-x,i.w[e.wIdx(u,h,w+1)]*=1-x,!!this.nestChild)if(d<=p){const m=u===0?0:u===a-1?a:u;if(u===0||u===a-1){const g=i.u0[w];i.u[e.uIdx(m,h,w)]+=(g-i.u[e.uIdx(m,h,w)])*x}}else{const m=h===0?0:h===o-1?o:h;if(h===0||h===o-1){const g=i.v0[w];i.v[e.vIdx(u,m,w)]+=(g-i.v[e.vIdx(u,m,w)])*x}}}}for(let h=0;h<o;h++)for(let u=0;u<a;u++)i.w[e.wIdx(u,h,0)]=0,i.w[e.wIdx(u,h,r)]=0}packVolumeRGBA(t){if(this.child){this.child.packVolumeRGBA(t);return}const e=this.fields,{nx:a,ny:o,nz:r,n:i,lv:s}=this.grid,l=w=>w>25e-6?1-Math.exp(-(w-25e-6)/6e-4):0,c=w=>{const m=l(.25*e.qi[w]),g=e.qs[w],v=g>1e-8?Math.min(1,Math.pow(g/15e-5,.55)):0,b=l(.2*e.qg[w]);return Math.min(1,m+v*.85+b)},h=.0015,u=w=>{if(w<=0)return 0;const m=w*255;return m>=255?255:m|0},d=w=>{if(w<=0)return 0;const m=Math.pow(w/h,.65)*255;return m>=255?255:m|0},p=w=>{if(w<=1e-7)return 0;const m=Math.pow(w/8e-4,.65)*255;return m>=255?255:m|0},f=(w,m,g)=>{t[g]=u(l(e.qc[w])),t[g+1]=u(c(w)),t[g+2]=d(e.qr[w]),t[g+3]=p(e.qh[w])},y=this.openK;if(s.even&&t.length>=i*4){for(let w=0;w<r;w++)for(let m=0;m<o;m++){const g=w+r*(o-1-m);for(let v=0;v<a;v++){const b=y?Math.max(w,y[v+a*m]):w;f(v+a*(m+o*b),w,(v+a*g)*4)}}return}const x=ce(a,o,r,s);if(!s.even){Uc(s,x,t,(w,m,g,v)=>{const b=Math.min(a-1,m*x.sx),k=Math.min(o-1,g*x.sy);f(b+a*(k+o*(y?Math.max(v,y[b+a*k]):v)),v,w)},w=>t=w);return}for(let w=0;w<x.nz;w++){const m=Math.min(r-1,w*x.sz);for(let g=0;g<x.ny;g++){const v=Math.min(o-1,g*x.sy),b=w+x.nz*(x.ny-1-g);for(let k=0;k<x.nx;k++){const M=Math.min(a-1,k*x.sx),q=y?Math.max(m,y[M+a*v]):m;f(M+a*(v+o*q),m,(k+x.nx*b)*4)}}}}updateCharge(t){if(t<=0)return;const{nx:e,ny:a,nz:o,dx:r,dy:i,lv:s}=this.grid,l=this.fields,c=e*a,h=this.charge,u=this.tmpCharge,d=ct(),p=Math.exp(-t/(600/Math.max(.3,d.recombination))),f=258.15,y=273.15,x=d.chargeCap;let w=!1;for(let S=0;S<o;S++){const T=l.p0[S],j=S*c;for(let E=0;E<a;E++){const F=j+E*e;for(let _=0;_<e;_++){const B=F+_;let R=h[B]*p;const L=l.qg[B]+l.qh[B],O=l.qi[B]+.7*l.qs[B];if(L>1e-6&&O>5e-8){const N=yt(l.theta[B],T);if(N<y){const U=Math.min(1,L/.002),I=Math.min(1,O/4e-4),D=Math.min(1,l.qc[B]/5e-4),G=1.1*d.chargeRate*U*I*(.25+.75*D)*t;N<f?(R-=G*.58,S+1<o?h[B+c]+=G*.48:R+=G*.2):(R+=G*.58,S+1<o&&(h[B+c]-=G*.48))}}h[B]=R,R!==0&&(w=!0)}}}if(!w){const S=Math.exp(-t/Math.max(60,d.flashDecay));this.chargeCol.fill(0);for(let T=0;T<e*a;T++)this.flash[T]*=S;return}const m=l.u,g=l.v,v=l.w,b=e+1,k=a+1,M=t/r,q=t/i,z=e-1,A=a-1;for(let S=0;S<o;S++){const T=t/s.h[S],j=S*c,E=S*b*a,F=S*e*k;for(let _=0;_<a;_++){const B=j+_*e,R=E+_*b,L=F+_*e,O=F+(_+1)*e,N=j+_*e,U=j+c+_*e;for(let I=0;I<e;I++){const D=.5*(m[R+I]+m[R+I+1]),G=.5*(g[L+I]+g[O+I]),J=.5*(v[N+I]+v[U+I]),Y=I-D*M,W=_-G*q,X=S-J*T;u[B+I]=!this.grid.wrap&&(Y<0||Y>z||W<0||W>A)?0:this.sampleField(h,Y,W,X)}}}h.set(u),u.set(h);for(let S=1;S<o;S++){const T=l.rho0[S],j=S*c,E=(S-1)*c;for(let F=0;F<a;F++){const _=j+F*e,B=E+F*e;for(let R=0;R<e;R++){const L=_+R,O=l.qg[L]+l.qh[L];if(O<1e-7)continue;const N=kr(O,T);if(N<=0)continue;const U=l.qi[L]+l.qs[L],I=O/(O+U+1e-9),D=h[L]*Math.min(.9,N*t/s.h[S])*I;u[L]-=D,u[B+R]+=D}}}h.set(u);const C=Math.exp(-t/Math.max(60,ct().flashDecay));for(let S=0;S<a;S++)for(let T=0;T<e;T++){const j=T+S*e;let E=0;for(let F=0;F<o;F++){const _=h[j+F*c];_>x?h[j+F*c]=x:_<-x&&(h[j+F*c]=-x);const B=Math.abs(h[j+F*c]);B>E&&(E=B)}this.chargeCol[j]=E,this.flash[j]*=C}}rollDisplayLightning(t){return(this.child??this).rollLightning(t)}sampleDisplayLightning(){return(this.child??this).assignStormCandidates()}assignStormCandidates(){const t=ms(this.grid,this.collectLightningCandidates(),this.stormLightningMemory);return this.stormLightningMemory=t.memory,this.lightningActivity=t.product,t.candidates}rollLightning(t){if(t<=0)return[];const e=wu(ms(this.grid,this.collectLightningCandidates(),[]).candidates,t);return this.commitLightningHits(e)}collectLightningCandidates(){const t=zt();if(!t.enableLightning)return[];const{nx:e,ny:a,nz:o,dx:r,dy:i,lv:s}=this.grid,l=this.fields,c=e*a,h=this.charge,u=[],d=fs(this.grid,l);for(let p=0;p<a;p++)for(let f=0;f<e;f++){const y=f+p*e,x=d[y];if(x<.4||this.chargeCol[y]<ct().flashThreshold)continue;let w=0,m=0,g=0,v=0,b=0,k=0,M=0,q=0,z=1,A=0,C=0;for(let V=1;V<o-1;V++){const at=y+V*c,vt=yt(l.theta[at],l.p0[V])-273.15,wt=h[at];l.qc[at]+l.qr[at]+l.qi[at]+l.qs[at]+l.qg[at]+l.qh[at]>1e-4&&(z=V);const Re=.5*(l.w[at]+l.w[at+c]);Re>A&&(A=Re),vt>-8?(wt>q&&(q=wt,M=V),C+=l.qr[at]+l.qg[at]+l.qh[at]):vt>-28?(w+=wt,wt<v&&(v=wt,g=V)):(m+=wt,wt>k&&(k=wt,b=V))}g||(g=Math.max(1,s.rung(.4))),b||(b=Math.max(g+1,Math.min(o-2,z))),M||(M=Math.max(1,s.even?Math.floor(g*.45):Math.floor(s.faceOf(.45*s.zc[g]))));let S=0;const T=t.enableAnvilLightning?.3/Math.max(.25,ct().anvilBias):1e9;for(let V=-1;V<=1;V++)for(let at=-1;at<=1;at++){if(!at&&!V)continue;const vt=f+at,wt=p+V;vt<0||wt<0||vt>=e||wt>=a||this.chargeCol[vt+wt*e]>T&&S++}const j=Math.max(800,Math.abs(s.zc[b]-s.zc[g])),E=Math.max(800,s.zc[g]),F=Math.max(1200,s.zc[b]),_=Math.abs(m-w)/(j*j)*4e6,B=v<-1&&C>2e-4?Math.abs(w)/(E*E)*3e6:0;let R=0;k>1.2&&(A<14||S>=2||q>2)&&(R=Math.abs(m)/(F*F)*22e5),q>3&&v>-2&&(R=Math.max(R,q/(E*E)*2e6));const L=m>1.2&&S>=2&&A<16?m*S*.2:0,O=Math.max(_,B,R,L);if(O<.6)continue;const N=Math.max(.2,ct().cgFraction),U=t.enableIC?_*.22/N:0,I=t.enableCG?B*2.15*N:0,D=t.enableCG?R*1.4*N:0,G=t.enableSpider?L*1.7*ct().anvilBias:0;if(U+I+D+G<=0)continue;const J=U+I+D+G;let Y=Math.random()*Math.max(1e-6,J),W="ic",X=m>=-w?1:-1,$=g,it=f,Mt=p,et=Math.max(g+4,b,Math.min(o-2,z));const lt=V=>Math.max(0,Math.min(e-1,V)),xt=V=>Math.max(0,Math.min(a-1,V)),St=(V,at)=>vu(f,p,e,a,r,i,V,at),Ct=(V,at,vt)=>{const wt=V+e*(at+a*vt);return l.qc[wt]>25e-6||l.qi[wt]+l.qs[wt]+l.qg[wt]+l.qh[wt]>3e-5||l.qr[wt]>2e-5},It=(V,at)=>{for(let vt=1;vt<o-1;vt++)if(Ct(V,at,vt))return!0;return!1},ft=(V,at,vt)=>{let wt=vt,se=1e9;for(let Re=1;Re<o-1;Re++){if(!Ct(V,at,Re))continue;const uo=Math.abs(Re-vt);uo<se&&(wt=Re,se=uo)}return wt};if(Y-=U,Y>0)if(Y-=I,Y<=0){const V=Math.random();W=V<.03?"bead":V<.08?"ribbon":"negcg",X=-1,$=g,et=1}else if(Y-=D,Y<=0)if(X=1,$=Math.max(b,Math.min(o-2,z),g+5),et=1,(S>=1||A<12)&&Math.random()<.82){W="anvil";const V=St(3,4);it=V.i,Mt=V.j}else{W="poscg";const V=St(1,2);it=V.i,Mt=V.j}else{W="spider",X=1,$=Math.max(b,Math.min(o-2,z)),et=$;const V=St(4,5);let at=f,vt=p;const wt=Math.sign(V.i-f)||(Math.random()<.5?-1:1),se=Math.sign(V.j-p)||(Math.random()<.5?-1:1),Re=Math.max(3,Math.round(Math.hypot(V.i-f,V.j-p)));for(let uo=0;uo<Re;uo++){let tl=at,el=vt,Dd=-1e9;for(let nl=-1;nl<=1;nl++)for(let al=-1;al<=1;al++){const ji=lt(at+wt+al),Ti=xt(vt+se+nl);if(ji===at&&Ti===vt||!It(ji,Ti))continue;const Od=h[ji+e*(Ti+a*$)];Od>Dd&&(Dd=Od,tl=ji,el=Ti)}if(tl===at&&el===vt)break;at=tl,vt=el}it=at,Mt=vt}else if(A>10&&z>g+2&&Math.random()<.08){W="ca",X=m>=-w?1:-1,$=Math.max(g,Math.min(o-3,z)),et=Math.min(o-2,$+3+Math.floor(Math.random()*3));const V=St(1,1);it=V.i,Mt=V.j}else{const V=Math.random()<.62?St(2,3):St(1,3);it=V.i,Mt=V.j}const pe=bu(f,p,it,Mt,It);it=pe.i,Mt=pe.j,$=ft(f,p,$),sd(W)||(et=ft(it,Mt,et)),u.push({i:f,j:p,k:$,endI:it,endJ:Mt,endK:et,kind:W,polarity:X,score:O,rate:x,stormId:0,product:x})}return u}commitLightningHits(t){const e=zt(),{nx:a,nz:o}=this.grid,r=[];for(const i of t){const s=i.kind==="ic"?.45:i.kind==="ca"?.35:i.kind==="negcg"||i.kind==="bead"||i.kind==="ribbon"?.55:i.kind==="poscg"||i.kind==="anvil"?.5:.4;this.neutralizeCharge(i.i,i.j,i.k,i.endI,i.endJ,i.endK,s);const l=i.i+i.j*a;this.flash[l]+=Math.min(18,5+i.score),r.push({i:i.i,j:i.j,k:i.k,kind:i.kind,polarity:i.polarity,endI:i.endI,endJ:i.endJ,endK:i.endK}),e.enableSprites&&(i.kind==="poscg"||i.kind==="anvil")&&i.score>8&&Math.random()<.08&&r.push({i:i.i,j:i.j,k:Math.min(o-2,i.k),kind:"sprite",polarity:1,endI:i.i,endJ:i.j,endK:o-2})}return r}neutralizeCharge(t,e,a,o,r,i,s){const{nx:l,ny:c,nz:h}=this.grid,u=l*c,d=Math.max(8,Math.abs(i-a)+Math.abs(o-t)+Math.abs(r-e)),p=Math.min(.85,Math.max(.1,s));for(let f=0;f<=d;f++){const y=f/d,x=Math.round(t+(o-t)*y),w=Math.round(e+(r-e)*y),m=Math.round(a+(i-a)*y);for(let g=-1;g<=1;g++)for(let v=-1;v<=1;v++)for(let b=-1;b<=1;b++){const k=x+b,M=w+v,q=m+g;if(k<0||M<0||q<0||k>=l||M>=c||q>=h)continue;const z=Math.exp(-.5*(b*b+v*v+g*g));this.charge[k+l*(M+c*q)]*=1-p*z}}for(let f=Math.max(0,e-1);f<=Math.min(c-1,e+1);f++)for(let y=Math.max(0,t-1);y<=Math.min(l-1,t+1);y++){let x=0;const w=y+f*l;for(let m=0;m<h;m++){const g=Math.abs(this.charge[w+m*u]);g>x&&(x=g)}this.chargeCol[w]=x}}prepareSurface(t,e){if(this.nestChild)return;pl(ql(t),kl(t));const a=xo(e,0);Kl(this.grid.nx*this.grid.dx,this.grid.ny*this.grid.dy,a.T,a.p,Math.max(this.grid.dx,this.grid.dy))}finishSurface(t,e,a){this.child=null,this.nestRect=null,this.nestAutoSpawned=!1,this.nestHasTrack=!1,this.nestTrackClock=0,this.nestQuietClock=0,this.heightGrid=null,this.waterGrid=null,this.kindGrid=null,this.tempGrid=null,this.soilGrid=null,this.vegGrid=null,this.openK=null,!this.nestChild&&(this.nestSurface=t?{...t}:null,this.nestSounding=e,t&&(this.installHeights(t,0,0,1,1),ka(a)&&this.releaseBubble(a),t.nest&&this.mountNest(fa(t.nest),e,a,!1)))}nestFollowEnabled(){var t;return this.nestFollowOverride!=null?this.nestFollowOverride:!(!zt().enableNestFollow||((t=this.nestRect)==null?void 0:t.follow)===!1)}updateStormNest(t){if(this.nestChild||t<=0||(this.nestTrackClock+=t,this.nestTrackClock<od))return;this.nestTrackClock=0;const e=zw(this.grid,this.fields),a=Aw(this.nestCx,this.nestCy,e,this.nestHasTrack);this.nestCx=a.x,this.nestCy=a.y,this.nestHasTrack=!0;const o=zt(),r=this.nestFollowEnabled();if(!this.nestRect){if(o.enableNestAutoSpawn&&e.intensity>=bw&&this.nestSounding){const s=Math.max(.18,Math.min(.4,ct().nestAutoFrac||kw)),l=rd(this.nestCx,this.nestCy,s,2);l.follow=!0,this.mountNest(l,this.nestSounding,this.lastBubbleOpts,!0)}return}if(e.intensity<Mw){this.nestQuietClock+=od,this.nestAutoSpawned&&this.nestQuietClock>=vw&&this.clearNest();return}if(this.nestQuietClock=0,!r||!Cw(this.nestRect,this.nestCx,this.nestCy))return;const i=jw(this.nestRect,this.nestCx,this.nestCy);this.nestRect.follow!==!1&&(i.follow=this.nestRect.follow),this.relocateNest(i)}mountNest(t,e,a,o){const r=this.nestSurface;if(!r)return;const i=fa(t);this.nestRect=i,this.nestAutoSpawned=o,this.nestQuietClock=0;const s=vl(this.grid,i),l=new sa(s);l.nestChild=!0,l.rebuild(s,e,{bubbleStrength:a.bubbleStrength,synoptic:Gt()}),l.hydrostatic="off",l.setRadiation(this.radiation),l.installHeights(r,i.x0,i.y0,i.x1,i.y1),this.child=l,this.blendChild(!0),this.mapDomain!=="nest"&&(this.mapDomain="parent")}clearNest(){this.child=null,this.nestRect=null,this.nestAutoSpawned=!1,this.nestQuietClock=0}relocateNest(t){const e=this.child,a=this.nestRect,o=this.nestSounding,r=this.nestSurface;if(!o||!r||!a)return;const i=fa(t),s=vl(this.grid,i),l=new sa(s);l.nestChild=!0,l.rebuild(s,o,{bubbleStrength:this.lastBubbleOpts.bubbleStrength,synoptic:Gt()}),l.hydrostatic="off",l.setRadiation(this.radiation),l.installHeights(r,i.x0,i.y0,i.x1,i.y1),this.child=l,this.nestRect=i,this.blendChild(!0),e&&this.remapChildFromOld(e,a,l,i)}remapChildFromOld(t,e,a,o){const r=t.grid,i=t.fields,s=a.grid,l=a.fields,c=["theta","qv","qc","qr","qi","qs","qg","qh","ni","p"],h=e.x1-e.x0,u=e.y1-e.y0,d=o.x1-o.x0,p=o.y1-o.y0;for(let f=0;f<s.ny;f++)for(let y=0;y<s.nx;y++){const x=o.x0+(y+.5)/s.nx*d,w=o.y0+(f+.5)/s.ny*p;if(x<e.x0||x>e.x1||w<e.y0||w>e.y1)continue;const m=(x-e.x0)/Math.max(1e-6,h)*r.nx-.5,g=(w-e.y0)/Math.max(1e-6,u)*r.ny-.5;for(let v=0;v<s.nz;v++)for(const b of c)l[b][s.idx(y,f,v)]=rn(i[b],r.nx,r.ny,m,g,v)}for(let f=0;f<s.ny;f++)for(let y=0;y<=s.nx;y++){y>=s.nx&&s.nx-1;const x=o.x0+y/s.nx*d,w=o.y0+(f+.5)/s.ny*p;if(x<e.x0||x>e.x1||w<e.y0||w>e.y1)continue;const m=(x-e.x0)/Math.max(1e-6,h)*r.nx,g=(w-e.y0)/Math.max(1e-6,u)*r.ny-.5;for(let v=0;v<s.nz;v++){const b=s.uIdx(y,f,v);l.u[b]=rn(i.u,r.nx+1,r.ny,m,g,v)}}for(let f=0;f<=s.ny;f++)for(let y=0;y<s.nx;y++){const x=o.x0+(y+.5)/s.nx*d,w=o.y0+f/s.ny*p;if(x<e.x0||x>e.x1||w<e.y0||w>e.y1)continue;const m=(x-e.x0)/Math.max(1e-6,h)*r.nx-.5,g=(w-e.y0)/Math.max(1e-6,u)*r.ny;for(let v=0;v<s.nz;v++)l.v[s.vIdx(y,f,v)]=rn(i.v,r.nx,r.ny+1,m,g,v)}for(let f=0;f<s.ny;f++)for(let y=0;y<s.nx;y++){const x=o.x0+(y+.5)/s.nx*d,w=o.y0+(f+.5)/s.ny*p;if(x<e.x0||x>e.x1||w<e.y0||w>e.y1)continue;const m=(x-e.x0)/Math.max(1e-6,h)*r.nx-.5,g=(w-e.y0)/Math.max(1e-6,u)*r.ny-.5;for(let v=0;v<=s.nz;v++)l.w[s.wIdx(y,f,v)]=rn(i.w,r.nx,r.ny,m,g,v)}}installHeights(t,e,a,o,r){this.sstC=t.sstC??22;const i=Al(t,this.grid,e,a,o,r);this.kindGrid=i.kind,this.tempGrid=i.temp,this.soilGrid=i.soil,this.vegGrid=i.veg,this.waterGrid=i.water,this.heightGrid=i.height,this.openK=i.openK,this.ground=null,this.refreshLandMask(),this.fillHills()}fillHills(){qa(this.grid,this.fields,this.openK,this.stillHills),Fo(this.grid,this.fields,this.openK,this.stillHills)}applyTerrainKinematics(t){const e=this.heightGrid,a=this.openK;if(!e||!a)return;const o=this.grid,r=this.fields,{nx:i,ny:s,nz:l,dx:c,dy:h}=o,u=ct(),d=zt();if(qa(this.grid,this.fields,this.openK,this.stillHills),!d.enableOrographic&&!d.enableLeeWaves)return;const p=Sl(t,Cl/Math.max(.3,u.terrainTau));for(let f=0;f<s;f++)for(let y=0;y<i;y++){const x=a[y+f*i];if(x>=l)continue;const w=o.uCenter(r.u,y,f,x),m=o.vCenter(r.v,y,f,x),g=d.enableOrographic?r1(e,i,s,y,f,c,h,w,m,o.wrap)*u.orographicLift:0,v=d.enableLeeWaves?Math.max(1,Math.min(6,Math.round(4*u.leeWaveDepth))):g!==0?1:0;for(let b=0;b<v&&x+b<l;b++){const k=x+b,M=o.wIdx(y,f,k),q=Math.exp(-b*(.85/Math.max(.5,u.leeWaveDepth))),z=g*q;b===0?r.w[M]=z:r.w[M]+=(z-r.w[M])*p*.55*q}for(let b=0;b<x;b++)r.w[o.wIdx(y,f,b)]=this.stillHills?0:r.w[o.wIdx(y,f,x)]}}applyTerrain(t){const e=this.heightGrid,a=this.openK;if(!e||!a)return;const o=this.grid,r=this.fields,{nx:i,ny:s,dx:l,dy:c}=o,h=ct(),u=zt(),d=_c(t),p=(w,m)=>o.nearI(w)+i*o.nearJ(m),f=(w,m)=>(e[p(w+1,m)]-e[p(w-1,m)])/(2*l),y=(w,m)=>(e[p(w,m+1)]-e[p(w,m-1)])/(2*c),x=w=>Math.max(-20,Math.min(20,r.theta[w+i*s*a[w]]-r.theta0[a[w]]));for(let w=0;d!==0&&w<s;w++){const m=o.wrap?o.nearJ(w+1):w+1;for(let g=0;g<i;g++){const v=o.wrap?o.nearI(g+1):g+1,b=g+w*i,k=a[b],M=f(g,w),q=y(g,w);if(Math.hypot(M,q)<=1e-4)continue;const z=x(b)/r.theta0[k]*d*.5,A=(C,S)=>k>=a[p(C,S)];A(g-1,w)&&(r.u[o.uIdx(g,w,k)]+=M*z),A(g+1,w)&&(r.u[o.uIdx(v,w,k)]+=M*z),A(g,w-1)&&(r.v[o.vIdx(g,w,k)]+=q*z),A(g,w+1)&&(r.v[o.vIdx(g,m,k)]+=q*z)}}qa(o,r,a,this.stillHills);for(let w=0;w<s;w++)for(let m=0;m<i;m++){const g=m+w*i,v=a[g];if(v===0&&e[g]<=.001)continue;const b=f(m,w),k=y(m,w),M=u.enableOrographic?(o.uCenter(r.u,m,w,v)*b+o.vCenter(r.v,m,w,v)*k)*h.orographicLift:0;r.w[g+i*s*v]=M;for(let q=0;q<v;q++)r.w[g+i*s*q]=this.stillHills?0:M}Fo(o,r,a,this.stillHills)}advanceNestOnly(t){this.nestChild||t<=0||(this.updateStormNest(t),this.stepNest(t))}ingestParentFields(t){if(this.nestChild)return;const e=["theta","qv","qc","qr","qi","qs","qg","qh","ni","p","u","v","w"];for(const a of e){const o=this.fields[a],r=t[a];o.length===r.length&&o.set(r)}}stepNest(t){const e=this.child,a=this.nestRect;if(!e||!a||this.nestChild||t<=0)return;e.hydrostatic="off",e.clockPaused=!0,e.sunHeld=this.clockPaused,Object.assign(e.radiation,this.radiation),e.placeIn(this.grid,a),e.frameU=this.frameU,e.frameV=this.frameV,e.stormRoom=this.stormRoom&&{...this.stormRoom,x:this.stormRoom.x-Math.min(a.x0,a.x1)*this.grid.xExtent,y:this.stormRoom.y-Math.min(a.y0,a.y1)*this.grid.yExtent};const o=a.refinement>=3?3:2,r=t/o;for(let i=0;i<o;i++)this.blendChild(!1),e.step(r);this.blendChild(!1)}placeIn(t,e){this.midX=((e.x0+e.x1)/2-.5)*t.xExtent,this.midY=((e.y0+e.y1)/2-.5)*t.yExtent}blendChild(t){const e=this.child,a=this.nestRect;if(!e||!a)return;const o=this.grid,r=e.grid,i=this.fields,s=e.fields,l=a.x1-a.x0,c=a.y1-a.y0,h=["theta","qv","qc","qr","qi","qs","qg","qh","ni","p"];for(let u=0;u<r.ny;u++)for(let d=0;d<r.nx;d++){const p=gi(d,u,r.nx,r.ny,t);if(p<=0)continue;const f=a.x0+(d+.5)/r.nx*l,y=a.y0+(u+.5)/r.ny*c,x=f*o.nx-.5,w=y*o.ny-.5;for(let m=0;m<r.nz;m++)for(const g of h){const v=rn(i[g],o.nx,o.ny,x,w,m),b=r.idx(d,u,m);s[g][b]=p>=1?v:s[g][b]*(1-p)+v*p}}for(let u=0;u<r.ny;u++)for(let d=0;d<=r.nx;d++){const p=d>=r.nx?r.nx-1:d,f=gi(p,u,r.nx,r.ny,t);if(f<=0)continue;const y=a.x0+d/r.nx*l,x=a.y0+(u+.5)/r.ny*c;for(let w=0;w<r.nz;w++){const m=rn(i.u,o.nx+1,o.ny,y*o.nx,x*o.ny-.5,w),g=r.uIdx(d,u,w);s.u[g]=f>=1?m:s.u[g]*(1-f)+m*f}}for(let u=0;u<=r.ny;u++)for(let d=0;d<r.nx;d++){const p=u>=r.ny?r.ny-1:u,f=gi(d,p,r.nx,r.ny,t);if(f<=0)continue;const y=a.x0+(d+.5)/r.nx*l,x=a.y0+u/r.ny*c;for(let w=0;w<r.nz;w++){const m=rn(i.v,o.nx,o.ny+1,y*o.nx-.5,x*o.ny,w),g=r.vIdx(d,u,w);s.v[g]=f>=1?m:s.v[g]*(1-f)+m*f}}for(let u=0;u<r.ny;u++)for(let d=0;d<r.nx;d++){const p=gi(d,u,r.nx,r.ny,t);if(p<=0)continue;const f=a.x0+(d+.5)/r.nx*l,y=a.y0+(u+.5)/r.ny*c,x=f*o.nx-.5,w=y*o.ny-.5;for(let m=0;m<=r.nz;m++){const g=rn(i.w,o.nx,o.ny,x,w,m),v=r.wIdx(d,u,m);s.w[v]=p>=1?g:s.w[v]*(1-p)+g*p}}}packRadarComposite(t){this.packMapProduct("refl",t)}packMapProduct(t,e){const a=this.viewSolver;if(a!==this){a.packMapProduct(t,e);return}const o=this.grid.nx*this.grid.ny*4;if(!(e.length<o)){if(this.prepareView(),t==="ltg"){const r=this.lightningActivity.length===this.grid.nx*this.grid.ny?this.lightningActivity:this.flash;du(this.grid,r,e);return}if(t==="charge"){es(this.grid,this.charge,this.chargeCol,e,"abs");return}if(t==="chargepos"){es(this.grid,this.charge,this.chargeCol,e,"pos");return}if(t==="chargeneg"){es(this.grid,this.charge,this.chargeCol,e,"neg");return}if(ns(t)){as(t,this.grid,on(this.fields,this.frameVelocity()),e,{sunFrac:va(this.radiation,this.place),flash:this.flash});return}hu(t,this.grid,on(this.fields,this.frameVelocity()),e,{time:this.time,sun:Co(this.radiation),middle:{x:this.midX,y:this.midY},frame:this.frameOffset()})}}cloudRainStats(){const t=this.fields;let e=0,a=0,o=0;for(let r=0;r<t.qc.length;r++){const i=t.qi[r]+t.qs[r]+t.qg[r]+t.qh[r],s=t.qc[r]+i;s>e&&(e=s),t.qr[r]>a&&(a=t.qr[r]),o+=s+t.qr[r]}return{cloudMax:e,rainMax:a,cloudMass:o}}};P(sa,"SLOW_DT",120);let Bn=sa;function Tw(n,t,e,a){const o=Math.min(Math.max(n,1),Math.max(t,1)),r=Math.max(e,1);if(a){const h=.4*o/40,u=48*r/20,d=o>2e4?60:45,p=Math.min(h,u,d);return p<1?1:p}const i=.75*Math.min(o,r)/25,s=48*r/16,l=o>2e3?30:12,c=Math.min(i,s,l);return c<1?1:c}function Pw(n,t){const{nx:e,ny:a,nz:o,lv:r}=n,i=e*a;let s=1e-6;for(let l=1;l<o;l++){let c=0;for(let h=l*i,u=h+i;h<u;h++){const d=Math.abs(t[h]);d>c&&(c=d)}s=Math.max(s,Math.min(120,c)/Math.min(r.h[l-1],r.h[l]))}return s}function As(n,t){const e=n.length,a=e>32768?2:1;let o=0;for(let r=0;r<e;r+=a){const i=n[r]<0?-n[r]:n[r];if(i>o&&(o=i,o>=t))break}return a>1?o*1.12:o}function gi(n,t,e,a,o){if(o)return 1;const r=Math.min(n,t,e-1-n,a-1-t);return r>=4?0:(4-r)/4}function rn(n,t,e,a,o,r){const i=t-1,s=e-1,l=a<0?0:a>i?i:Math.floor(a),c=o<0?0:o>s?s:Math.floor(o),h=l<i?l+1:l,u=c<s?c+1:c,d=a-l<0?0:a-l>1?1:a-l,p=o-c<0?0:o-c>1?1:o-c,f=(w,m)=>n[w+t*(m+e*r)],y=f(l,c)*(1-d)+f(h,c)*d,x=f(l,u)*(1-d)+f(h,u)*d;return y*(1-p)+x*p}function Fw(n,t,e=24,a){const{nx:o,ny:r,nz:i}=n,s=Math.max(1,a??Math.floor(Math.max(o,r)/Math.max(4,e))),l=[],c=Math.floor(s/2),h=Math.floor(s/2);for(let u=h;u<r;u+=s)for(let d=c;d<o;d+=s){const p=Math.min(i-1,nt(o,d,u)),f=n.uCenter(t.u,d,u,p),y=n.vCenter(t.v,d,u,p);l.push({i:d,j:u,u:f,v:y,spd:Math.hypot(f,y)})}return l}const Ew={t925:{pPa:92500},td925:{pPa:92500},w925:{pPa:92500},t850:{pPa:85e3},td850:{pPa:85e3},w850:{pPa:85e3},t700:{pPa:7e4},td700:{pPa:7e4},w700:{pPa:7e4},omega:{pPa:7e4},t500:{pPa:5e4},td500:{pPa:5e4},w500:{pPa:5e4},z500:{pPa:5e4},vortadv:{pPa:5e4},pv:{pPa:5e4},w300:{pPa:3e4},w200:{pPa:2e4},doppler:{above:1500},w3k:{above:3e3},ulj:{above:1e4},shear01:{shearTo:1e3},shear03:{shearTo:3e3},shear06:{shearTo:6e3},shear08:{shearTo:8e3}};function ld(n){return Ew[n]??null}function cd(n,t,e,a){const{nx:o,ny:r,nz:i,dz:s}=n,l=[],c=Math.max(1,a),h=Math.floor(c/2),u="pPa"in e?Wa(t,e.pPa):null;for(let d=h;d<r;d+=c)for(let p=h;p<o;p+=c){const f=Math.min(i-1,nt(o,p,d)),y=g=>n.uCenter(t.u,p,d,Math.max(g,f)),x=g=>n.vCenter(t.v,p,d,Math.max(g,f));let w,m;if(u){if(f>u.k+Math.round(u.up))continue;w=$a(u,y),m=$a(u,x)}else{const g="above"in e?e.above:"shearTo"in e?e.shearTo:0,v=Math.min(i-1,f+Math.round(g/s)),b="shearTo"in e;w=y(v)-(b?y(f):0),m=x(v)-(b?x(f):0)}l.push({i:p,j:d,u:w,v:m,spd:Math.hypot(w,m)})}return l}const _w=300,Rw=48;class Bw{constructor(){P(this,"last",null)}clear(){this.last=null}due(t){return!this.last||t-this.last.time>=_w}look(t,e,a){const o=Math.min(Rw,t.nx,t.ny),r=new Float32Array(o*o),i=new Float32Array(o*o);for(let c=0;c<t.ny;c++){const h=Math.floor(c*o/t.ny)*o;for(let u=0;u<t.nx;u++){const d=h+Math.floor(u*o/t.nx);r[d]+=e.rainAccum[u+c*t.nx]||0,i[d]++}}for(let c=0;c<r.length;c++)r[c]/=i[c];const{last:s}=this;if(this.last={time:a,mm:r,n:o},!s||s.n!==o||a<=s.time)return null;const l=3600/(a-s.time);return{n:o,rain:r.map((c,h)=>Math.max(0,c-s.mm[h])*l)}}}const Ss=["#24476b","#4d86b3","#a9c9df","#f1efe9","#eab58f","#cf6d49","#8f2a1f"],Lw={updraft:{title:"Vertical velocity",units:"m/s",min:-15,max:15,diverging:!0,threshold:.25,stops:Ss},theta:{title:"Temperature departure",units:"K",min:-4,max:4,diverging:!0,threshold:.3,stops:Ss},moisture:{title:"Relative humidity",units:"%",min:0,max:100,diverging:!1,threshold:.85,stops:["#7a5a33","#b89a63","#e3dcc0","#9ccbbd","#4b9aa3","#1f5d78"]},vorticity:{title:"Vertical vorticity",units:"10⁻³ s⁻¹",min:-4,max:4,diverging:!0,threshold:.3,stops:Ss},coldpool:{title:"Cold pool (θ deficit)",units:"K",min:0,max:8,diverging:!1,threshold:.15,stops:["#f1efe9","#b9d7e6","#6ea6cc","#3769a0","#1d3565"]}},Cs=[[1,[150,200,240]],[5,[60,150,225]],[10,[60,185,90]],[25,[240,215,60]],[50,[240,130,40]],[1/0,[210,45,45]]],hd=n=>n<0?0:n>1?1:n;function Iw(n,t,e){var i;const{nx:a,ny:o}=n,r=a*o;if(!(e.length<r*4))for(let s=0;s<r;s++){const l=Math.max(0,t.rainAccum[s]||0)+Math.max(0,t.snowAccum[s]||0)+Math.max(0,t.hailAccum[s]||0),c=((i=Cs.find(([u])=>l<u))==null?void 0:i[1])??Cs[Cs.length-1][1],h=s*4;e[h]=c[0],e[h+1]=c[1],e[h+2]=c[2],e[h+3]=l<.5?0:Math.min(230,120+l*10)}}const Dw=.1,Ow=16;function ud(n){return n>0?n>=1?255:n*255|0:0}function dd(n,t){return(n%t+t)%t}function Nw(n,t,e,a){const{nx:o,ny:r}=n,i=o*r;if(e.length<i*4)return;const s=0,l=0,c=Math.floor(s*o),h=Math.floor(l*r);for(let u=0;u<r;u++){const d=dd(u+h,r);for(let p=0;p<o;p++){const f=p+u*o,y=(dd(p+c,o)+d*o)*4;e[y]=ud(Math.max(0,t.rainAccum[f]||0)/Ow),e[y+1]=ud(Math.max(0,t.snowDepth[f]||0)/Dw)}}}function Gw(n,t,e){const{nx:a,ny:o,nz:r}=n;for(let i=0;i<o;i++)for(let s=0;s<a;s++){const l=Math.min(r-1,nt(a,s,i)),c=t.theta0[l],h=Math.max(0,c-t.theta[n.idx(s,i,l)]),u=hd(h/8),d=(s+i*a)*4;e[d]=30,e[d+1]=80+u*40,e[d+2]=160+u*60,e[d+3]=u<.08?0:Math.min(160,40+u*180)}}function Uw(n,t,e,a,o){const r=n.w[t.wIdx(e,a,o)],i=n.w[t.wIdx(e,a,o+1)];return .5*(r+i)}function Ww(n,t,e,a,o){const{nx:r,ny:i,dx:s,dy:l}=t,c=Math.max(0,e-1),h=Math.min(r-1,e+1),u=Math.max(0,a-1),d=Math.min(i-1,a+1),p=n.v[t.vIdx(h,a,o)],f=n.v[t.vIdx(c,a,o)],y=n.u[t.uIdx(e,d,o)],x=n.u[t.uIdx(e,u,o)];return(p-f)/(2*s)-(y-x)/(2*l)}function $w(n,t,e,a,o,r){const i=t.idx(a,o,r);switch(n){case"updraft":return Uw(e,t,a,o,r);case"theta":return e.theta[i]-e.theta0[r];case"moisture":{const s=yt(e.theta[i],e.p0[r]),l=Pt(s,e.p0[r]);return l>1e-8?Math.min(1,e.qv[i]/l)*100:0}case"vorticity":return Ww(e,t,a,o,r)*1e3;case"coldpool":return Math.max(0,e.theta0[r]-e.theta[i])}}function Vw(n,t,e,a){const o=Lw[n],r=o.max-o.min||1,i=ce(t.nx,t.ny,t.nz,t.lv),s=i.nx*i.ny*i.nz*4;if(a.length<s)return;const l=(c,h,u,d)=>{const p=$w(n,t,e,c,h,u),y=hd((p-o.min)/r)*255|0;a[d]=y,a[d+1]=y,a[d+2]=y,a[d+3]=255};if(!t.lv.even){Uc(t.lv,i,a,(c,h,u,d)=>l(Math.min(t.nx-1,h*i.sx),Math.min(t.ny-1,u*i.sy),d,c),c=>a=c);return}for(let c=0;c<i.nz;c++){const h=Math.min(t.nz-1,c*i.sz);for(let u=0;u<i.ny;u++){const d=Math.min(t.ny-1,u*i.sy),p=c+i.nz*(i.ny-1-u);for(let f=0;f<i.nx;f++){const y=Math.min(t.nx-1,f*i.sx);l(y,d,h,(f+i.nx*p)*4)}}}}const Hw=[[0,43,108,179],[.35,167,200,206],[.55,232,209,134],[.75,226,123,18],[1,220,65,16]],Xw=[[0,43,108,179],[.25,128,165,210],[.5,238,238,238],[.75,226,123,18],[1,220,65,16]];function sn(n,t,e){return n<t?t:n>e?e:n}function fd(n,t,e,a){const o=sn(n,0,1);let r=0;for(;r<t.length-1&&o>t[r+1][0];)r++;const i=t[r],s=t[Math.min(t.length-1,r+1)],l=Math.max(1e-6,s[0]-i[0]),c=(o-i[0])/l;e[a]=Math.round(i[1]+(s[1]-i[1])*c),e[a+1]=Math.round(i[2]+(s[2]-i[2])*c),e[a+2]=Math.round(i[3]+(s[3]-i[3])*c),e[a+3]=255}function Jw(n,t){if(n<=1e-12)return-80;const e=n*t/(.622+n);return Je(Math.max(1,e))}function Yw(n,t,e,a,o){if(e<0||a<0||e>=n.nx||a>=n.ny)return null;const{nz:r,dx:i,dy:s}=n,l=new Float32Array(r*6),c=nt(n.nx,e,a),h=Ue(n,t)[e+a*n.nx];let u=Ir,d=0;const p=n.idx(e,a,c),f=t.p0[c],y=yt(t.theta[p],f),x=Math.max(0,t.qv[p]),w=n.uCenter(t.u,e,a,c),m=n.vCenter(t.v,e,a,c);for(let g=0;g<r;g++){const v=g<c,b=v?p:n.idx(e,a,g),k=v?f:t.p0[g],M=v?y:yt(t.theta[b],k),q=v?x:Math.max(0,t.qv[b]),z=v?w:n.uCenter(t.u,e,a,g),A=v?m:n.vCenter(t.v,e,a,g),C=v?0:n.wCenter(t.w,e,a,g),S=g*6;if(l[S]=n.lv.zc[g],l[S+1]=k/100,l[S+2]=M-273.15,l[S+3]=Jw(q,k),l[S+4]=z,l[S+5]=A,v)continue;C>d&&(d=C);const T=Na(t,b,g,h);T>u&&(u=T)}return{i:e,j:a,xKm:(e+.5)*i/1e3,yKm:(a+.5)*s/1e3,nz:r,levels:l,indices:u2(n,t,e,a),t:o,dbz:u,w:d,rain:Math.max(0,t.precipRate[e+a*n.nx]||0)}}function Kw(n,t,e){const a=n.p0[e],o=yt(n.theta[t],a),r=Math.max(0,n.qv[t]);return n.theta[t]*Math.exp(Dt*r/(ot*Math.max(o,1)))}function Qw(n,t,e){const{nx:a,ny:o,nz:r}=n,i=sn(Math.round(e.i0),0,a-1),s=sn(Math.round(e.j0),0,o-1),l=sn(Math.round(e.i1),0,a-1),c=sn(Math.round(e.j1),0,o-1),h=Math.hypot(l-i,c-s),u=sn(Math.round(h)+1,2,160),d=new Uint8Array(u*r*4),p=e.variable,f=p==="refl"?Ue(n,t):null;for(let x=0;x<u;x++){const w=u===1?0:x/(u-1),m=sn(Math.round(i+(l-i)*w),0,a-1),g=sn(Math.round(s+(c-s)*w),0,o-1),v=nt(a,m,g);for(let b=0;b<r;b++){const k=n.idx(m,g,b),M=(x+(r-1-b)*u)*4;if(b<v){d[M]=90,d[M+1]=78,d[M+2]=62,d[M+3]=255;continue}if(p==="refl")I2(Na(t,k,b,f[m+g*a]),d,M);else if(p==="thetae"){const q=Kw(t,k,b);fd((q-320)/60,Hw,d,M)}else{const q=n.wCenter(t.w,m,g,b);fd((q+20)/40,Xw,d,M)}}}const y=Math.hypot((l-i)*n.dx,(c-s)*n.dy)/1e3;return{width:u,nz:r,lengthKm:y,variable:p,rgba:d}}const md=(n,t,e)=>`
${n}
@group(1) @binding(0) var<storage, read> u: array<f32>;
@group(1) @binding(1) var<storage, read> v: array<f32>;
@group(1) @binding(2) var<storage, read> w: array<f32>;
@group(1) @binding(3) var<storage, read> src: array<vec4<f32>>;
@group(1) @binding(4) var<storage, read_write> dst: array<vec4<f32>>;
@group(1) @binding(5) var<storage, read> colThermo: array<vec4<f32>>;
${jt(6)}
// nearCell() for the four cells around one.
fn nearCells(i: vec4<i32>, n: i32) -> vec4<i32> {
  let none = vec4<i32>(0);
  let side = vec4<i32>(i32(par.wrap) * n);
  let at = i + select(none, side, i < none) - select(none, side, i >= vec4<i32>(n));
  return clamp(at, none, vec4<i32>(n - 1));
}

fn slope(a: vec4<f32>, b: vec4<f32>) -> vec4<f32> {
  let s = sign(a) * min(min(2.0 * abs(a), 2.0 * abs(b)), 0.5 * abs(a + b));
  return select(vec4<f32>(0.0), s, a * b > vec4<f32>(0.0));
}
/**
 * Value carried through the face between b and c, cr = Courant number.
 * Written without an early return: with one, the quick first build some drivers
 * make of this kernel writes nothing at all, see settleKernels().
 */
fn face(a: vec4<f32>, b: vec4<f32>, c: vec4<f32>, d: vec4<f32>, cr: f32) -> vec4<f32> {
  let up = b + 0.5 * (1.0 - min(cr, 1.0)) * slope(b - a, c - b);
  let down = c - 0.5 * (1.0 + max(cr, -1.0)) * slope(c - b, d - c);
  return select(down, up, cr >= 0.0);
}

/**
 * Flux through the low and high face of a cell along one direction. at holds
 * the two cells before and the two after it. Differences from the cell value q,
 * so any leftover divergence in the wind cannot make heat or water.
 */
fn low(at: vec4<i32>, q: vec4<f32>, cr: f32) -> vec4<f32> {
  return cr * (face(src[at.x], src[at.y], q, src[at.z], cr) - q);
}
fn high(at: vec4<i32>, q: vec4<f32>, cr: f32) -> vec4<f32> {
  return cr * (face(src[at.y], q, src[at.z], src[at.w], cr) - q);
}
fn along(at: vec4<i32>, q: vec4<f32>, crLow: f32, crHigh: f32) -> vec4<f32> {
  return low(at, q, crLow) - high(at, q, crHigh);
}

@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let k = i32(id.z);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  if (i >= nx || j >= ny || k >= nz) { return; }
  let nxy = nx * ny;
  let row = nx * j + nxy * k;
  let col = i + nxy * k;
  let ij = i + nx * j;
  let c = ij + nxy * k;
  let nu = nx + 1;
  let nv = ny + 1;
  let crW = u[i + nu * (j + ny * k)] * par.dt * par.invDx;
  let crE = u[i + 1 + nu * (j + ny * k)] * par.dt * par.invDx;
  let crS = v[i + nx * (j + nv * k)] * par.dt * par.invDy;
  let crN = v[i + nx * (j + 1 + nv * k)] * par.dt * par.invDy;
  let crD = w[ij + nxy * k] * par.dt * par.lev[k].y;
  let crU = w[ij + nxy * (k + 1)] * par.dt * par.lev[k].y;
  let q = src[c];
  let uu = crW + crE;
  let vv = crS + crN;
  let atEdge = vec4<bool>(i == 0, i == nx - 1, j == 0, j == ny - 1);
  let inward = vec4<f32>(uu, -uu, vv, -vv) > vec4<f32>(0.0);
  let ground = floorAt(ij);
  if ((any(atEdge & inward) & (par.wrap < 0.5)) | (k < ground)) {
    dst[c] = ${t};
    return;
  }
  let around = vec4<i32>(-2, -1, 1, 2);
  var next = q + along(nearCells(i + around, nx) + row, q, crW, crE);
  next = next + along(nearCells(j + around, ny) * nx + col, q, crS, crN);
  let rho = colThermo[k].z;
  let rD = 0.5 * (rho + colThermo[max(k - 1, 0)].z) / rho;
  let rU = 0.5 * (rho + colThermo[min(k + 1, nz - 1)].z) / rho;
  let at = vec4<i32>(max(k - 2, ground), max(k - 1, ground), min(k + 1, nz - 1), min(k + 2, nz - 1)) * nxy + ij;
  next = next + rD * low(at, q, crD) - rU * high(at, q, crU);
  ${e}
  dst[c] = next;
}
`,Zw=n=>md(n,"vec4<f32>(colThermo[k].w, colThermo[k + nz].x, 0.0, 0.0)","next = vec4<f32>(next.x, max(next.yzw, vec3<f32>(0.0)));"),t3=n=>md(n,"vec4<f32>(0.0)","next = max(next, vec4<f32>(0.0));"),tt=n=>{const t=n.toPrecision(9);return t.includes("e")||t.includes(".")?t:`${t}.0`},e3=120,n3=4e-11,a3=n=>`
${n}
@group(1) @binding(0) var<storage, read> colThermo: array<vec4<f32>>;
@group(1) @binding(1) var<storage, read_write> warm: array<vec4<f32>>;
@group(1) @binding(2) var<storage, read_write> cold: array<vec4<f32>>;
@group(1) @binding(3) var<storage, read> w: array<f32>;
@group(1) @binding(4) var<storage, read_write> rainAccum: array<f32>;
@group(1) @binding(5) var<storage, read_write> snowDepth: array<f32>;
${jt(6)}
const PI = 3.14159265;
const T0 = 273.15;
const TH = ${tt(Lo)};
const LV = ${tt(Dt)};
const LF = ${tt(At)};
const LS = ${tt(Et)};
const CP = ${tt(ot)};
const RV = ${tt(te)};
const CW = 4187.0;
const CICE = 2106.0;
const KA = ${tt(Ce)};
const PSI = ${tt(An)};
const SMALL = 1e-9;
const KOENIG = array<vec2<f32>, 31>(
  ${vr.map((t,e)=>`vec2<f32>(${tt(t*1e7)}, ${tt(br[e])})`).join(`,
  `)}
);

fn qsatLiq(T: f32, p: f32) -> f32 {
  let tc = T - T0;
  let e = 611.2 * exp(17.67 * tc / (tc + 243.5));
  return 0.622 * e / max(1.0, p - e);
}
fn qsatIce(T: f32, p: f32) -> f32 {
  let tc = T - T0;
  if (tc >= 0.0) { return qsatLiq(T, p); }
  let e = 611.21 * exp(22.587 * tc / (tc + 273.86));
  return max(1e-7, 0.622 * e / max(1000.0, p - e));
}
fn cooper(tc: f32) -> f32 {
  if (tc >= ${tt(n0)}) { return 0.0; }
  return min(${tt(a0)}, 5.0 * exp(-0.304 * tc)) * par.iceNuc;
}
/** Growth of one crystal at water saturation, kg/s. */
fn koenig(tc: f32, m: f32) -> f32 {
  let x = clamp(-tc, 1.0, 31.0) - 1.0;
  let k = min(29, i32(x));
  let a = KOENIG[k];
  let b = KOENIG[k + 1];
  let gm = m * 1000.0;
  return 1e-10 * mix(a.x * pow(gm, a.y), b.x * pow(gm, b.y), x - f32(k));
}
fn slope(q: f32, rho: f32, n0: f32, rhoX: f32) -> f32 {
  return sqrt(sqrt(PI * rhoX * n0 / (rho * q)));
}
fn fallA(rho: f32, rhoX: f32) -> f32 {
  return sqrt(4.0 * 9.81 * rhoX / (3.0 * ${tt(gr)} * rho));
}
/** Sweep-out rate and ventilation of graupel or hail. */
fn rimer(q: f32, rho: f32, n0: f32, rhoX: f32) -> vec2<f32> {
  let l = slope(q, rho, n0, rhoX);
  let a = fallA(rho, rhoX);
  return vec2<f32>(
    PI * n0 * a * ${tt(u0)} / (4.0 * pow(l, 3.5)),
    n0 * (0.78 / (l * l) + ${tt(.31*Oo**(1/3)*d0)} * sqrt(a / ${tt(Do)}) / pow(l, 2.75)),
  );
}
/** Water a rimer can freeze per second before its surface stays wet. */
fn freezable(vent: f32, tc: f32, qv: f32, p: f32, rho: f32) -> f32 {
  let heat = -KA * tc + LV * PSI * rho * (qsatLiq(T0, p) - qv);
  return max(0.0, 2.0 * PI * vent * heat / (rho * (LF + CW * tc)));
}
/** Sublimation of a rimer in one step. */
fn sublime(q: f32, qv: f32, T: f32, p: f32, rho: f32, vent: f32, dt: f32) -> f32 {
  let qsi = qsatIce(T, p);
  if (qv >= qsi) { return 0.0; }
  let a = LS * LS / (KA * RV * T * T);
  let b = 1.0 / (rho * qsi * PSI);
  return min(q, min(
    2.0 * PI * (1.0 - qv / qsi) * vent / (rho * (a + b)) * dt,
    (qsi - qv) / (1.0 + LS * LS * qsi / (CP * RV * T * T)),
  ));
}

/** Fall speeds of ice, snow, graupel, hail (m/s). */
fn speeds(q: vec4<f32>, rho: f32, rhoG: f32) -> vec4<f32> {
  var s = vec4<f32>(${tt(b0)}, 0.0, 0.0, 0.0);
  if (q.y > SMALL) {
    s.y = ${tt(Hn*r0/6)} * pow(slope(q.y, rho, ${tt(Sn)}, ${tt(ja)}), ${tt(-No)}) * sqrt(rhoG / rho);
  }
  if (q.z > SMALL) {
    s.z = fallA(rho, ${tt(tn)}) * ${tt(Go/6)} / sqrt(slope(q.z, rho, ${tt(Xn)}, ${tt(tn)}));
  }
  if (q.w > SMALL) {
    let r = max(rho, 0.25);
    s.w = fallA(r, ${tt(ue)}) * ${tt(Go/6)} / sqrt(slope(q.w, r, ${tt(Fa)}, ${tt(ue)}));
  }
  return s;
}

@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  if (i >= nx || j >= ny) { return; }
  let nxy = nx * ny;
  let ij = i + nx * j;
  let ground = floorAt(ij);
  let dt = par.dt;
  let rhoG = colThermo[0].z;
  var anyIce = false;

  for (var k: i32 = ground; k < nz; k = k + 1) {
    let idc = ij + nxy * k;
    let ww = warm[idc];
    let cc = cold[idc];
    var th = ww.x;
    var qv = max(0.0, ww.y);
    var qc = max(0.0, ww.z);
    var qr = max(0.0, ww.w);
    var qi = max(0.0, cc.x);
    var qs = max(0.0, cc.y);
    var qg = max(0.0, cc.z);
    var qh = max(0.0, cc.w);
    if (qc + qr + qi + qs + qg + qh < 1e-10) { continue; }
    let p = colThermo[k].x;
    let ex = colThermo[k].y;
    let rho = max(0.05, colThermo[k].z);
    let hf = LF / (CP * ex);
    let hs = LS / (CP * ex);

    // Rain colder than -38 C freezes at once.
    if (th * ex < TH && qr > 0.0) { qg = qg + qr; th = th + hf * qr; qr = 0.0; }

    // Cloud ice: new crystals, growth at the droplets' expense, sublimation.
    var T = th * ex;
    var tc = T - T0;
    if (tc < 0.0 && T >= TH) {
      let qsi = qsatIce(T, p);
      let limit = (qv - qsi) / (1.0 + LS * LS * qsi / (CP * RV * T * T));
      let nCooper = cooper(tc) / rho;
      var d = 0.0;
      if (limit > 0.0) {
        d = min(limit, max(0.0, nCooper * ${tt(Ze)} - qi)) * min(1.0, dt / 20.0);
      }
      let q = qi + d;
      if (q > 1e-12) {
        let n = clamp(max(nCooper, q / ${tt(n3)}), q / ${tt(Io)}, q / ${tt(Ze)});
        if (limit > 0.0) {
          let grow = min(nCooper, n) * koenig(tc, q / n) * ((qv - qsi) / max(1e-8, qsatLiq(T, p) - qsi)) * dt;
          d = d + clamp(grow, 0.0, max(0.0, limit - d));
        } else {
          let size = pow(6.0 * q / (PI * ${tt(o0)} * n), 1.0 / 3.0);
          let a = LS * LS / (KA * RV * T * T);
          let b = 1.0 / (rho * qsi * PSI);
          d = d - min(q, min(-limit, n * 2.0 * PI * size * (1.0 - qv / qsi) / (a + b) * dt));
        }
      }
      qi = max(0.0, qi + d);
      qv = max(0.0, qv - d);
      th = th + hs * d;
      let spill = max(0.0, qi - nCooper * ${tt(Io)}) * (1.0 - exp(-dt / ${tt(e3)}));
      qi = qi - spill;
      qs = qs + spill;
    }

    // Snow.
    T = th * ex;
    tc = T - T0;
    if (tc < 0.0 && qi > 0.0) {
      let m = min(qi, ${tt(c0)} * par.iceAuto * exp(0.025 * tc) *
        max(0.0, qi - ${tt(l0)} * par.iceGate) * dt);
      qi = qi - m;
      qs = qs + m;
    }
    if (qs > SMALL) {
      let l = slope(qs, rho, ${tt(Sn)}, ${tt(ja)});
      let fall = sqrt(rhoG / rho);
      let sweep = ${tt(Math.PI*Sn*Hn*i0/4)} * pow(l, ${tt(-3-No)}) * fall;
      let vent = ${tt(Sn)} * (0.78 / (l * l) +
        ${tt(.31*Oo**(1/3)*s0*Math.sqrt(Hn)/Math.sqrt(Do))} * sqrt(fall) * pow(l, ${tt(-5.25/2)}));
      if (tc < 0.0) {
        let saci = min(qi, sweep * exp(0.025 * tc) * qi * dt);
        qi = qi - saci;
        let sacw = min(qc, sweep * qc * dt * par.riming);
        qc = qc - sacw;
        qs = qs + saci + sacw;
        th = th + hf * sacw;
        let qsi = qsatIce(T, p);
        let a = LS * LS / (KA * RV * T * T);
        let b = 1.0 / (rho * qsi * PSI);
        let rate = 2.0 * PI * (qv / qsi - 1.0) * vent / (rho * (a + b)) * dt;
        let room = (qv - qsi) / (1.0 + LS * LS * qsi / (CP * RV * T * T));
        let dep = select(-min(qs, min(-rate, -room)), min(rate, room), rate > 0.0);
        qs = max(0.0, qs + dep);
        qv = max(0.0, qv - dep);
        th = th + hs * dep;
      } else {
        let sacw = min(qc, sweep * qc * dt);
        qc = qc - sacw;
        qr = qr + sacw;
        let rate = 2.0 * PI * KA * tc * vent / (rho * LF) + CW * tc / LF * sweep * qc;
        let m = min(qs, min(rate * dt, CP * tc / LF));
        qs = qs - m;
        qr = qr + m;
        th = th - hf * m;
      }
    }

    // Graupel: rain freezing (Bigg), rimed snow, collection, melting.
    T = th * ex;
    tc = T - T0;
    if (tc < 0.0) {
      if (qr > SMALL) {
        let l = slope(qr, rho, ${tt(Ta)}, ${tt(Pa)});
        // Split so f32 does not overflow.
        let big = ${tt(20*Math.PI*Math.PI*h0*Ta*Pa*1e-21)} / rho * pow(1000.0 / l, 7.0);
        let m = min(qr, big * (exp(${tt(-.66)} * tc) - 1.0) * dt);
        qr = qr - m;
        qg = qg + m;
        th = th + hf * m;
      }
      let m = min(qs, ${tt(m0)} * par.snowAuto * exp(0.09 * tc) *
        max(0.0, qs - ${tt(f0)} * par.snowGate) * dt);
      qs = qs - m;
      qg = qg + m;
    }
    if (qg > SMALL) {
      let r = rimer(qg, rho, ${tt(Xn)}, ${tt(tn)});
      if (tc < 0.0) {
        let gw = min(qc, r.x * qc * dt);
        let gr = min(qr, r.x * qr * dt);
        let gi = min(qi, r.x * 0.1 * qi * dt);
        let gs = min(qs, r.x * exp(0.09 * tc) * qs * dt);
        qc = qc - gw;
        qr = qr - gr;
        qi = qi - gi;
        qs = qs - gs;
        qg = qg + gw + gr + gi + gs;
        th = th + hf * (gw + gr);
        let s = sublime(qg, qv, T, p, rho, r.y, dt);
        qg = qg - s;
        qv = qv + s;
        th = th - hs * s;
      } else {
        let gw = min(qc, r.x * qc * dt);
        qc = qc - gw;
        qr = qr + gw;
        let rate = 2.0 * PI * KA * tc * r.y / (rho * LF) + CW * tc / LF * r.x * (qc + qr);
        let m = min(qg, min(rate * dt, CP * tc / LF));
        qg = qg - m;
        qr = qr + m;
        th = th - hf * m;
      }
    }

    // Hail: graupel in wet growth, or cycled through a strong updraft.
    T = th * ex;
    tc = T - T0;
    if (par.hail > 0.0 && tc < 0.0 && qg > SMALL) {
      let r = rimer(qg, rho, ${tt(Xn)}, ${tt(tn)});
      let ice = 1.0 - CICE * tc / (LF + CW * tc);
      let wet = r.x * (qc + qr + 0.1 * qi + exp(0.09 * tc) * qs) >
        freezable(r.y, tc, qv, p, rho) + r.x * (qi + qs) * ice;
      let up = 0.5 * (w[idc] + w[idc + nxy]);
      let cycled = tc < -2.0 && tc > -35.0 && up > 8.0 && qg > ${tt(x0)} && qc + qr > 2e-4;
      if (wet || cycled) {
        let m = qg * (1.0 - exp(-dt * par.hail * select(0.35, 1.0, wet) / ${tt(y0)}));
        qg = qg - m;
        qh = qh + m;
      }
    }
    if (qh > SMALL) {
      let r = rimer(qh, rho, ${tt(Fa)}, ${tt(ue)});
      if (tc < 0.0) {
        let s = r.x * dt * par.hail;
        let hw = min(qc, s * qc);
        let hr = min(qr, s * qr);
        var hi = min(qi, 0.1 * s * qi);
        var hs2 = min(qs, exp(0.09 * tc) * s * qs);
        let wet = (freezable(r.y, tc, qv, p, rho) +
          r.x * (qi + qs) * (1.0 - CICE * tc / (LF + CW * tc))) * dt;
        var frozen = hw + hr;
        if (frozen + hi + hs2 > wet) {
          hi = min(qi, s * qi);
          hs2 = min(qs, s * qs);
          frozen = min(hw + hr, max(0.0, wet - hi - hs2));
        }
        qc = qc - hw;
        qr = qr + hw - frozen;
        qi = qi - hi;
        qs = qs - hs2;
        qh = qh + frozen + hi + hs2;
        th = th + hf * frozen;
        let sub = sublime(qh, qv, T, p, rho, r.y, dt);
        qh = qh - sub;
        qv = qv + sub;
        th = th - hs * sub;
      } else {
        let hw = min(qc, r.x * qc * dt);
        qc = qc - hw;
        qr = qr + hw;
        let rate = (2.0 * PI * KA * tc * r.y / (rho * LF) + CW * tc / LF * r.x * (qc + qr)) * par.melting;
        let m = min(qh, min(rate * dt, CP * tc / LF));
        qh = qh - m;
        qr = qr + m;
        th = th - hf * m;
      }
    }

    // Cloud ice melts above 0 C. Below -38 C droplets freeze at once.
    T = th * ex;
    if (T > T0 && qi > 0.0) {
      let m = min(qi, (T - T0) * CP / LF);
      qi = qi - m;
      qc = qc + m;
      th = th - hf * m;
    } else if (T < TH) {
      qi = qi + qc;
      th = th + hf * qc;
      qc = 0.0;
      T = th * ex;
      let qsi = qsatIce(T, p);
      if (qi > 0.0 && qv < qsi) {
        let d = min(qi, (qsi - qv) / (1.0 + LS * LS * qsi / (CP * RV * T * T)));
        qi = qi - d;
        qv = qv + d;
        th = th - hs * d;
      }
    }
    warm[idc] = vec4<f32>(th, max(0.0, qv), max(0.0, qc), max(0.0, qr));
    cold[idc] = max(vec4<f32>(0.0), vec4<f32>(qi, qs, qg, qh));
    anyIce = anyIce || qi + qs + qg + qh > 0.0;
  }
  if (!anyIce) { return; }

  var landed = vec4<f32>(0.0);
  if (par.even < 0.5) {
    // Layer by layer from the top, as fallThrough() on the CPU.
    var above = vec4<f32>(0.0);
    for (var k: i32 = nz - 1; k >= ground; k = k - 1) {
      let idc = ij + nxy * k;
      let q = cold[idc];
      if (q.x + q.y + q.z + q.w + landed.x + landed.y + landed.z + landed.w <= 0.0) { continue; }
      let rho = max(0.05, colThermo[k].z);
      let all = q * rho * par.lev[k].x + landed;
      let left = all / (1.0 + speeds(max(q, above / rho), rho, rhoG) * dt * par.lev[k].y);
      above = left * par.lev[k].y;
      cold[idc] = above / rho;
      landed = max(vec4<f32>(0.0), all - left);
    }
  }
  // Fall, from the bottom up, so nothing falls twice in one step.
  for (var k: i32 = ground; k < nz && par.even > 0.5; k = k + 1) {
    let idc = ij + nxy * k;
    let q = cold[idc];
    if (q.x + q.y + q.z + q.w <= 0.0) { continue; }
    let rho = max(0.05, colThermo[k].z);
    cold[idc] = vec4<f32>(0.0);
    let dest = f32(k) - min(vec4<f32>(48.0), speeds(q, rho, rhoG) * dt / max(par.dz, 1.0));
    for (var s: i32 = 0; s < 4; s = s + 1) {
      if (q[s] <= 0.0) { continue; }
      let k0 = i32(floor(dest[s]));
      let upper = dest[s] - f32(k0);
      if (k0 >= ground) {
        cold[ij + nxy * k0][s] += q[s] * (1.0 - upper) * rho / colThermo[k0].z;
      } else {
        landed[s] += q[s] * (1.0 - upper) * rho * par.dz;
      }
      if (k0 >= ground - 1) {
        if (upper > 0.0) { cold[ij + nxy * (k0 + 1)][s] += q[s] * upper * rho / colThermo[k0 + 1].z; }
      } else {
        landed[s] += q[s] * upper * rho * par.dz;
      }
    }
  }
  // Snow lies where the air at the ground is freezing. The rest lands as water.
  if (warm[ij + nxy * ground].x * colThermo[ground].y <= T0) {
    snowDepth[ij] += landed.y / ${tt(ja)};
    landed.y = 0.0;
  }
  rainAccum[ij] += landed.x + landed.y + landed.z + landed.w;
}
`;function js(n,t,e,a){return new Promise((o,r)=>{let i=0,s=a==null?void 0:a();const l=setInterval(()=>{const c=a==null?void 0:a();c!==s&&(i=0),s=c,!(++i<t)&&(clearInterval(l),r(new Error(`${e} did not finish`)))},1e3);n.then(o,r).finally(()=>clearInterval(l))})}class Ts{constructor(t,e,a){P(this,"adapter");P(this,"device");P(this,"queue");P(this,"limits");P(this,"supported");this.adapter=t,this.device=e,this.queue=a;const o=e.limits;this.limits={maxStorageBufferBindingSize:o.maxStorageBufferBindingSize,maxBufferSize:o.maxBufferSize,maxComputeWorkgroupsPerX:o.maxComputeWorkgroupsPerDimension,maxComputeWorkgroupsPerY:o.maxComputeWorkgroupsPerDimension,maxComputeWorkgroupsPerZ:o.maxComputeWorkgroupsPerDimension,maxComputeWorkgroupSizeX:o.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:o.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:o.maxComputeWorkgroupSizeZ,maxStorageBufferBindingsPerFragmentStage:o.maxStorageBuffersPerShaderStage,maxStorageBufferBindingsPerComputeStage:o.maxStorageBuffersPerShaderStage},this.supported=!0}static async request(){if(typeof navigator>"u"||!("gpu"in navigator))return null;const t=navigator.gpu;if(!t)return null;let e=null;try{e=await t.requestAdapter({powerPreference:"high-performance"})}catch{try{e=await t.requestAdapter({})}catch{return null}}if(!e)return null;const a=e.limits,o={};a.maxStorageBuffersPerShaderStage>=8&&(o.maxStorageBuffersPerShaderStage=Math.min(a.maxStorageBuffersPerShaderStage,16)),a.maxBufferSize>0&&(o.maxBufferSize=a.maxBufferSize),a.maxStorageBufferBindingSize>0&&(o.maxStorageBufferBindingSize=a.maxStorageBufferBindingSize);let r;try{r=await e.requestDevice({requiredLimits:o})}catch{try{r=await e.requestDevice()}catch{return null}}return r.limits.maxStorageBuffersPerShaderStage<8?(r.destroy(),null):new Ts(e,r,r.queue)}createBuffer(t,e,a=!1){return this.device.createBuffer({size:t,usage:e,mappedAtCreation:a})}createReadbackBuffer(t){return this.device.createBuffer({size:t,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ})}writeBuffer(t,e,a=0){this.queue.writeBuffer(t,a,e)}copyBuffer(t,e,a,o,r){const i=this.device.createCommandEncoder();i.copyBufferToBuffer(t,e,a,o,r),this.queue.submit([i.finish()])}dispose(){this.device.destroy()}}function pd(n,t,e=[],a=null){const o=zt();if(!o.enableLightning)return{candidates:[],product:new Float32Array(n.nx*n.ny),memory:[]};const{nx:r,ny:i,nz:s,dx:l,dy:c,lv:h}=n,u=r*i,d=[],p=a??fs(n,t),f=u>4e4?2:1,y=(g,v,b,k)=>vu(g,v,r,i,l,c,b,k),x=(g,v,b)=>{const k=g+r*(v+i*b);return t.qc[k]>25e-6||t.qi[k]+t.qs[k]+t.qg[k]+t.qh[k]>3e-5||t.qr[k]>2e-5},w=(g,v)=>{for(let b=1;b<s-1;b++)if(x(g,v,b))return!0;return!1},m=(g,v,b)=>{let k=b,M=1e9;for(let q=1;q<s-1;q++){if(!x(g,v,q))continue;const z=Math.abs(q-b);z<M&&(k=q,M=z)}return k};for(let g=0;g<i;g+=f)for(let v=0;v<r;v+=f){const b=v+g*r,k=p[b];if(k<.4)continue;let M=0,q=1,z=Math.max(1,h.rung(.4)),A=Math.max(z+2,h.rung(.7)),C=0;for(let W=1;W<s-1;W++){const X=b+W*u,$=t.qi[X]+t.qs[X]+t.qg[X]+t.qh[X];t.qc[X]+t.qr[X]+$>1e-4&&(q=W),yt(t.theta[X],t.p0[W])-273.15>-12&&(M+=t.qr[X]+t.qg[X]+t.qh[X]);const et=.5*(t.w[X]+t.w[X+u]);et>C&&(C=et),$>2e-4&&W>z&&(A=W)}const S=k/3;let T=0;const j=o.enableAnvilLightning?.35:1e9;for(let W=-f;W<=f;W+=f)for(let X=-f;X<=f;X+=f){if(!X&&!W)continue;const $=v+X,it=g+W;if($<0||it<0||$>=r||it>=i)continue;let Mt=0;for(let et=A;et<Math.min(s-1,A+4);et++){const lt=$+r*(it+i*et);Mt+=t.qi[lt]+t.qs[lt]+t.qg[lt]}Mt>j*1e-4&&T++}const E=Math.max(.2,ct().cgFraction),F=o.enableIC?S*.16:0,_=o.enableCG&&M>1e-4?S*1.95*E:0,B=o.enableCG&&(T>=1||C<12)?S*1.2*E:0,R=o.enableSpider&&T>=1?S*1.45*ct().anvilBias:0,L=F+_+B+R;if(L<=0)continue;let O=Math.random()*L,N="ic",U=1,I=z,D=v,G=g,J=Math.max(z+3,A,Math.min(s-2,q));if(O-=F,O>0)if(O-=_,O<=0){const W=Math.random();N=W<.03?"bead":W<.08?"ribbon":"negcg",U=-1,I=z,J=1}else if(O-=B,O<=0)if(U=1,I=Math.max(A,z+4),J=1,(T>=1||C<12)&&Math.random()<.82){N="anvil";const W=y(v,g,3,4);D=W.i,G=W.j}else{N="poscg";const W=y(v,g,1,2);D=W.i,G=W.j}else{N="spider",U=1,I=Math.max(A,Math.min(s-2,q)),J=I;const W=y(v,g,4,5);D=W.i,G=W.j}else if(C>10&&q>z+2&&Math.random()<.08){N="ca",U=Math.random()<.5?1:-1,I=Math.max(z,Math.min(s-3,q)),J=Math.min(s-2,I+3+Math.floor(Math.random()*3));const W=y(v,g,1,1);D=W.i,G=W.j}else{const W=Math.random()<.62?y(v,g,2,3):y(v,g,1,3);D=W.i,G=W.j}const Y=bu(v,g,D,G,w);D=Y.i,G=Y.j,I=m(v,g,I),sd(N)||(J=m(D,G,J)),d.push({i:v,j:g,k:I,endI:D,endJ:G,endK:J,kind:N,polarity:U,score:S,rate:k,stormId:0,product:k})}return d.sort((g,v)=>v.score-g.score),ms(n,d,e)}function o3(n,t,e,a=null){if(e<=0)return[];const o=zt(),{nz:r}=n,i=wu(pd(n,t,[],a).candidates,e),s=[];for(const l of i)s.push({i:l.i,j:l.j,k:l.k,kind:l.kind,polarity:l.polarity,endI:l.endI,endJ:l.endJ,endK:l.endK}),o.enableSprites&&(l.kind==="poscg"||l.kind==="anvil")&&l.score>6&&Math.random()<.1&&s.push({i:l.i,j:l.j,k:Math.min(r-2,l.k),kind:"sprite",polarity:1,endI:l.i,endJ:l.j,endK:r-2});return s}const vi=15e5,i3=8,r3=2,Ps=2e7,s3=16,l3=400;class c3{constructor(){P(this,"piece",Ps);P(this,"visits",0);P(this,"step",0);P(this,"stepBefore",0);P(this,"waited",0);P(this,"waiting",[]);P(this,"lastDone",0)}add(t){return this.visits+=t,this.step+=t,this.visits>=this.piece}async handedOver(t){if(this.waited>l3){this.visits=0;return}for(this.waiting.push({done:t.onSubmittedWorkDone().catch(()=>{}),visits:this.visits}),this.visits=0;this.waiting.length>=r3;){const e=this.waiting.shift(),a=performance.now();await e.done;const o=performance.now();this.waited+=o-a;const r=o-this.lastDone;if(this.lastDone=o,r>.5&&r<400){const i=e.visits*i3/r;this.piece=Math.min(4*Ps,Math.max(Ps/20,this.stepBefore/s3,this.piece*.8+i*.2))}}}begin(){this.step>0&&(this.stepBefore=this.step),this.step=this.visits=this.waited=0,this.waiting.length=0,this.lastDone=performance.now()}}const Fs=12*1024*1024,h3=3;class u3{constructor(t,e){P(this,"all",[]);P(this,"free",[]);P(this,"queue",[]);this.device=t;for(let a=0;a<h3;a++)this.all.push(e(Fs));this.free.push(...this.all)}async get(t,e,a){const o=[];for(let r=0;r<e;r+=Fs)o.push(this.part(t,r,Math.min(Fs,e-r),a));await Promise.all(o)}async part(t,e,a,o){const r=this.free.pop()??await new Promise(i=>this.queue.push(i));try{const i=this.device.createCommandEncoder();i.copyBufferToBuffer(t,e,r,0,a),this.device.queue.submit([i.finish()]),await r.mapAsync(GPUMapMode.READ,0,a),o(r.getMappedRange(0,a),e),r.unmap()}finally{const i=this.queue.shift();i?i(r):this.free.push(r)}}destroy(){for(const t of this.all)t.destroy()}}const $e=8,d3=$e+ge,yd=40;function f3(n,t,e,a,o,r,i=0,s=Ku(n),l=!1){const c=new Float32Array(yd+4*re);return c.set(s,yd),c.set([n.nx,n.ny,n.nz,n.dz,Math.min(n.dx,n.dy),e,t.sun.up,t.swTop,t.swDepth,t.lwNight,t.lwLand,t.lwWater,t.evapLand,t.evapVeg,t.evapWater,t.waterExch,t.albLand,t.albWater,t.roughVeg,t.drag,t.mix,t.landWater?1:0,t.pace,o,r,l?t.slope:0,0,a/86400,i,n.wrap?1:0,0,0,t.sun.east,t.sun.north,n.dx,n.dy,n.wrap?0:1/So]),c}const xd=`
struct Surf {
  nx: f32, ny: f32, nz: f32, dz: f32,
  dxMin: f32, dt: f32, sunUp: f32, swTop: f32,
  swDepth: f32, lwNight: f32, lwLand: f32, lwWater: f32,
  evapLand: f32, evapVeg: f32, evapWater: f32, waterExch: f32,
  albLand: f32, albWater: f32, roughVeg: f32, drag: f32,
  mixAmt: f32, landWater: f32, pace: f32, frameU: f32,
  frameV: f32, slope: f32, pad3: f32, clearRate: f32,
  tick: f32, wrap: f32, pad4: f32, pad5: f32,
  sunEast: f32, sunNorth: f32, dx: f32, dy: f32,
  lean: f32, pad0: f32, pad1: f32, pad2: f32,
  lev: array<vec4<f32>, ${re}>,
};
@group(0) @binding(0) var<uniform> sp: Surf;

fn near(i: i32, n: i32) -> i32 {
  let side = i32(sp.wrap) * n;
  return clamp(i + select(0, side, i < 0) - select(0, side, i >= n), 0, n - 1);
}
/** Layers over the ground of a column that it mixes, and the first of them that cools as clear air. */
fn coolFrom(c: i32) -> i32 { return i32(land[2 * c + 1].w) / 256; }
fn mixedOf(c: i32) -> i32 { return i32(land[2 * c + 1].w) - 256 * coolFrom(c); }
`,m3=`
${xd}
@group(1) @binding(0) var<storage, read_write> warm: array<vec4<f32>>;
@group(1) @binding(1) var<storage, read> cold: array<vec4<f32>>;
@group(1) @binding(2) var<storage, read> colThermo: array<vec4<f32>>;
${jt(3)}@group(1) @binding(4) var<storage, read_write> ground: array<f32>;
@group(1) @binding(5) var<storage, read> u: array<f32>;
@group(1) @binding(6) var<storage, read> v: array<f32>;
@group(1) @binding(7) var<storage, read> rainAccum: array<f32>;

const CP = 1004.0;
const RD = 287.05;
const RV = 461.5;
const LV = 2.5e6;
const G = 9.81;
const P0 = 100000.0;
const PI = 3.14159265;
const SIGMA = 5.670374e-8;
const EMISS = 0.97;
const KAPPA = 0.4;
const OMEGA_DAY = 7.2722052e-5;
const CT_NUM = 0.01206018;
const LEVELS = ${ge};

struct Col {
  water: bool, veg: f32, z1: f32, off: f32, ps: f32, exS: f32, ex1: f32, rho: f32,
  z0: f32, z0h: f32, ct: f32, omega: f32, albedo: f32, sw: f32,
  lwClear: f32, lwScale: f32, evap: f32, wind2: f32,
};
struct Flux { h: f32, e: f32, cdU: f32, ts: f32 };
struct Sky { trans: f32, beam: f32, lw: f32 };

/** The sun over this column: sine of its height, diffuse share, longwave multiplier (findSun on the CPU). */
var<private> mu: f32;
var<private> diffuse: f32;
var<private> lwHere: f32;
/** Its way east and north, for ground that slopes. */
var<private> toSun: vec2<f32>;
/** Lowest open layer of this column. */
var<private> k0: i32;

fn findSun(i: i32, j: i32) {
  let at = vec2<f32>((f32(i) + 0.5 - 0.5 * sp.nx) * sp.dx, (f32(j) + 0.5 - 0.5 * sp.ny) * sp.dy);
  let r = length(at);
  let outward = dot(vec2<f32>(sp.sunEast, sp.sunNorth), at) / max(r, 1.0);
  mu = sp.sunUp * cos(r * sp.lean) + outward * sin(r * sp.lean);
  toSun = vec2<f32>(sp.sunEast, sp.sunNorth) + (outward * cos(r * sp.lean) - sp.sunUp * sin(r * sp.lean) - outward) * at / max(r, 1.0);
  diffuse = clamp(0.1 + 0.5 * exp(-max(mu, 0.0) / 0.15), 0.0, 1.0);
  lwHere = select(1.0, sp.lwNight, mu < 0.02);
}

fn cbrt(x: f32) -> f32 { return pow(max(x, 0.0), 1.0 / 3.0); }
fn p4(x: f32) -> f32 { let s = x * x; return s * s; }
fn qsatAt(T: f32, p: f32) -> f32 {
  let c = T - 273.15;
  let e = 611.2 * exp(17.67 * c / (c + 243.5));
  return 0.622 * e / max(1.0, p - e);
}
fn clearEps(qv: f32, p: f32, T: f32) -> f32 {
  let q = max(qv, 0.0);
  return clamp(1.24 * pow(q * p / (0.622 + q) / 100.0 / T, 1.0 / 7.0), 0.3, 0.98);
}
fn louis(rib: f32, cn: f32, zz: f32, k: f32) -> f32 {
  if (rib < 0.0) {
    return 1.0 - k * 5.0 * rib / (1.0 + 75.0 * cn * sqrt(-rib * zz));
  }
  let s = sqrt(1.0 + rib);
  if (k > 2.5) { return 1.0 / (1.0 + 10.0 * rib * s); }
  return 1.0 / (1.0 + 10.0 * rib / s);
}
fn uC(i: i32, j: i32, k: i32) -> f32 {
  let nu = i32(sp.nx) + 1;
  let o = i + nu * (j + i32(sp.ny) * k);
  return 0.5 * (u[o] + u[o + 1]);
}
fn vC(i: i32, j: i32, k: i32) -> f32 {
  let nx = i32(sp.nx);
  let o = i + nx * (j + (i32(sp.ny) + 1) * k);
  return 0.5 * (v[o] + v[o + nx]);
}
fn thv(ij: i32, k: i32) -> f32 {
  let ww = warm[ij + k * i32(sp.nx) * i32(sp.ny)];
  return ww.x * (1.0 + 0.608 * ww.y);
}

fn cloudColumn(ij: i32, tGround: f32, dt: f32) -> Sky {
  let nz = i32(sp.nz);
  let nxny = i32(sp.nx) * i32(sp.ny);
  var tau = 0.0;
  var lw = 0.0;
  var trBot = 1.0;
  var hasCloud = false;
  for (var k = k0; k < nz; k = k + 1) {
    let id = ij + k * nxny;
    var ww = warm[id];
    let liq = ww.z;
    let ice = cold[id].x + 0.5 * cold[id].y;
    if (liq + ice < 1e-6) { continue; }
    hasCloud = true;
    let th = colThermo[k];
    let m = th.z * sp.lev[k].x * 1000.0;
    tau = tau + (0.15 * liq + 0.055 * ice) * m;
    let e = 1.0 - exp(-(0.158 * liq + 0.05 * ice) * m);
    let T = ww.x * th.y;
    lw = lw + trBot * e * (1.0 - clearEps(ww.y, th.x, T)) * SIGMA * p4(T);
    if (dt > 0.0) {
      let up = 0.2 * trBot * e * SIGMA * (p4(tGround) - p4(T)) * sp.lwLand * lwHere;
      ww.x = ww.x + clamp(up * dt * 1000.0 / (m * CP * th.y), -0.5, 0.5);
      warm[id] = ww;
    }
    trBot = trBot * (1.0 - e);
  }
  var s: Sky;
  s.trans = 1.0 / (1.0 + 0.1125 * tau);
  s.beam = min(1.0, exp(-tau / max(mu, 0.05)) / s.trans);
  s.lw = lw;
  if (!hasCloud || dt <= 0.0) { return s; }
  var swIn = 0.0;
  if (mu > 0.005) { swIn = sp.swTop * mu * exp(-sp.swDepth / mu); }
  let swAbs = 0.1 * (1.0 - s.trans) * swIn;
  var trTop = 1.0;
  for (var k = nz - 1; k >= k0; k = k - 1) {
    let id = ij + k * nxny;
    var ww = warm[id];
    let liq = ww.z;
    let ice = cold[id].x + 0.5 * cold[id].y;
    if (liq + ice < 1e-6) { continue; }
    let th = colThermo[k];
    let m = th.z * sp.lev[k].x * 1000.0;
    let e = 1.0 - exp(-(0.158 * liq + 0.05 * ice) * m);
    if (e < 1e-4) { continue; }
    let T = ww.x * th.y;
    let net = trTop * e * ((clearEps(ww.y, th.x, T) - 1.0) * SIGMA * p4(T) * sp.lwLand * lwHere + swAbs);
    ww.x = ww.x + clamp(net * dt / (th.z * CP * sp.lev[k].x * th.y), -1.5, 1.5);
    warm[id] = ww;
    trTop = trTop * (1.0 - e);
  }
  return s;
}

fn isWater(ij: i32) -> bool {
  let kind = land[2 * ij].w;
  return sp.landWater > 0.5 && select((land[2 * ij].x < 0.2), (kind >= 0.5), kind >= 0.0);
}
/** Sunlight per horizontal area on tilted ground, as a share of that on flat ground. */
fn slopeBeam(i: i32, j: i32) -> f32 {
  let nx = i32(sp.nx);
  let ny = i32(sp.ny);
  let hx = (land[2 * (near(i + 1, nx) + nx * j)].z - land[2 * (near(i - 1, nx) + nx * j)].z) / (2.0 * sp.dx);
  let hy = (land[2 * (i + nx * near(j + 1, ny))].z - land[2 * (i + nx * near(j - 1, ny))].z) / (2.0 * sp.dy);
  let facing = max(0.0, mu - toSun.x * hx - toSun.y * hy);
  return select(1.0, clamp(1.0 + sp.slope * (facing / max(mu, 0.05) - 1.0), 0.0, 4.0), mu > 0.01);
}

fn fillColumn(i: i32, j: i32, ij: i32, soil: f32, sky: Sky) -> Col {
  var c: Col;
  let a = warm[ij + k0 * i32(sp.nx) * i32(sp.ny)];
  let paint = land[2 * ij + 1];
  c.water = isWater(ij);
  c.veg = select(paint.z, 0.0, c.water);
  c.z1 = 0.5 * sp.lev[k0].x;
  // Air half a layer over the painted ground, not over the step.
  let high = land[2 * ij].z;
  let gap = sp.lev[k0 + 1].w - sp.lev[k0].w;
  let rise = select(0.0, clamp(high - sp.lev[k0].w + c.z1, -c.z1, c.z1), high > 0.0);
  c.off = rise * max(0.0, warm[ij + (k0 + 1) * i32(sp.nx) * i32(sp.ny)].x - a.x) / gap;
  c.ex1 = colThermo[k0].y;
  c.exS = c.ex1 + G * max(0.0, sp.lev[k0].w - high) / (CP * a.x);
  c.ps = P0 * pow(c.exS, CP / RD);
  c.rho = c.ps / (RD * a.x * c.exS);
  let beam = (1.0 - diffuse) * sky.beam;
  var alb = 0.0;
  if (c.water) {
    c.z0 = 2e-4;
    c.z0h = 1e-4;
    let lake = land[2 * ij].w >= 0.0 && land[2 * ij].w < 1.5;
    c.ct = select(1.0 / (4.18e6 * ${xc.toFixed(1)}), 1.0 / (4.18e6 * ${wc.toFixed(1)}), lake);
    c.omega = 0.0;
    let direct = 0.037 / (1.1 * pow(max(mu, 0.0), 1.4) + 0.15);
    alb = sp.albWater * (beam * direct + (1.0 - beam) * 0.06);
    c.lwScale = sp.lwWater * lwHere;
    c.evap = sp.evapWater;
  } else {
    let rv = clamp(c.veg * sp.roughVeg, 0.0, 1.0);
    c.z0 = min(0.01 + 0.8 * rv * rv, 0.2 * c.z1);
    c.z0h = 0.1 * c.z0;
    c.ct = CT_NUM / (700.0 + 1300.0 * soil) * (1.0 - c.veg) + 1.2e-5 * c.veg;
    c.omega = OMEGA_DAY;
    let bare = 0.3 - 0.14 * soil;
    alb = sp.albLand * (bare + (0.12 - bare) * c.veg);
    c.lwScale = sp.lwLand * lwHere;
    c.evap = sp.evapLand;
  }
  c.albedo = clamp(alb, 0.02, 0.9);
  var clear = 0.0;
  if (mu > 0.005) { clear = sp.swTop * mu * exp(-sp.swDepth * (c.ps / P0) / mu); }
  c.sw = clear * sky.trans;
  if (sp.slope > 0.0) { c.sw = c.sw * (1.0 - beam + beam * slopeBeam(i, j)); }
  if (!c.water) { c.sw = c.sw * clamp(land[2 * ij].x, 0.75, 1.25); }
  let T1 = a.x * c.exS;
  c.lwClear = clearEps(a.y, c.ps, T1) * SIGMA * p4(T1) + sky.lw;
  let uu = uC(i, j, k0) + sp.frameU;
  let vv = vC(i, j, k0) + sp.frameV;
  c.wind2 = uu * uu + vv * vv;
  return c;
}

fn energyStep(
  c: Col, ts: f32, t2: f32, soil: f32, thA: f32, qA: f32,
  hPrev: f32, zi: f32, dt: f32, airCap: f32,
) -> Flux {
  let thS = ts / c.exS;
  let qS = qsatAt(ts, c.ps);
  let thvA = thA * (1.0 + 0.608 * qA);
  let wStar = cbrt(G / thA * hPrev * max(zi, 100.0) / (c.rho * CP));
  let U2 = max(0.25, c.wind2 + 1.44 * wStar * wStar);
  let U = sqrt(U2);
  let wet = select(soil, 1.0, c.water);
  let thvS = thS * (1.0 + 0.608 * (qA + wet * max(0.0, qS - qA)));
  let rib = clamp(G * c.z1 * (thvA - thvS) / (thvA * U2), -20.0, 10.0);
  let lm = log(c.z1 / c.z0);
  let lh = log(c.z1 / c.z0h);
  let cdn = KAPPA * KAPPA / (lm * lm);
  let chn = KAPPA * KAPPA / (lm * lh);
  var out: Flux;
  out.cdU = cdn * louis(rib, cdn, c.z1 / c.z0, 2.0) * U;
  var chU = max(5e-4, chn * louis(rib, chn, c.z1 / c.z0h, 3.0) * U);
  if (c.water) { chU = chU * sp.waterExch; }
  chU = chU / (1.0 + chU * airCap);
  var gE = chU;
  if (!c.water && qS >= qA) {
    let bare = 0.5 * (1.0 - cos(PI * min(1.0, soil / 0.75)));
    let light = max(0.02, c.sw / (c.sw + 150.0));
    let rc = 70.0 / (light * clamp(soil / 0.6, 0.02, 1.0));
    gE = chU * ((1.0 - c.veg) * bare + c.veg * sp.evapVeg / (1.0 + chU * rc));
  }
  gE = min(chU, gE * c.evap);
  let kH = c.rho * CP * c.exS * chU;
  let kE = c.rho * gE;
  let h0 = kH * (thS - thA);
  let e0 = kE * (qS - qA);
  let dH = kH / c.exS;
  let dE = kE * qS * LV / (RV * ts * ts);
  let up = EMISS * SIGMA * p4(ts);
  let rn0 = c.sw * (1.0 - c.albedo) + c.lwScale * (EMISS * c.lwClear - up);
  let dRn = -4.0 * c.lwScale * up / ts;
  let g0 = rn0 - h0 - LV * e0;
  let dG = dRn - dH - LV * dE;
  let dTs = dt * (c.ct * g0 - c.omega * (ts - t2)) / (1.0 + dt * (c.omega - c.ct * dG));
  out.ts = ts + dTs;
  out.h = h0 + dH * dTs;
  out.e = e0 + dE * dTs;
  return out;
}

fn mixColumn(i: i32, j: i32, ij: i32, fx: Flux, c: Col, dt: f32) -> f32 {
  let nxny = i32(sp.nx) * i32(sp.ny);
  let N = mixedOf(ij);
  // The layers are counted from the lowest open one.
  let low = ij + k0 * nxny;
  // Height over the ground of the middle of layer n is lev[k0 + n].w + lift.
  let lift = c.z1 - sp.lev[k0].w;
  if (N < 2) { return c.z1; }
  let wth = fx.h / (c.rho * CP) + 0.608 * warm[low].x * fx.e / c.rho;
  let ust3 = pow(fx.cdU * sqrt(c.wind2), 1.5);
  let thv1 = thv(ij, k0);
  var excess = 0.0;
  if (wth > 0.0) {
    excess = clamp(6.5 * wth / max(cbrt(ust3 + 0.6 * G / thv1 * wth * 1000.0), 0.1), 0.05, 2.0);
  }
  let thvP = thv1 + excess;
  var zi = lift + sp.lev[k0 + N - 1].w;
  var prev = thv1;
  for (var n = 1; n < N; n = n + 1) {
    let cur = thv(ij, k0 + n);
    if (cur > thvP) {
      zi = lift + mix(sp.lev[k0 + n - 1].w, sp.lev[k0 + n].w, clamp((thvP - prev) / max(1e-6, cur - prev), 0.0, 1.0));
      break;
    }
    prev = cur;
  }
  zi = max(zi, c.z1);
  let r = sp.dxMin / max(zi, 50.0);
  let r2 = r * r;
  let r23 = cbrt(r2);
  let share = clamp((r2 + 0.07 * r23) / (r2 + 0.142 * r23 + 0.071), 0.0, 1.0);
  let wst3 = max(0.0, G / thv1 * wth * zi);

  var a: array<f32, LEVELS>;
  var b: array<f32, LEVELS>;
  var cc: array<f32, LEVELS>;
  var x: array<vec2<f32>, LEVELS>;
  a[0] = 0.0;
  for (var n = 0; n < N; n = n + 1) {
    // Solve for the change from the lowest cell, so f32 keeps its digits.
    let k = k0 + n;
    x[n] = warm[low + n * nxny].xy - warm[low].xy;
    if (n == N - 1) { cc[n] = 0.0; break; }
    let zf = lift + sp.lev[k].w + 0.5 * sp.lev[k].x;
    let perGap = sp.lev[k + 1].z;
    var K = 0.0;
    if (zf < zi) {
      let ws = cbrt(ust3 + 8.0 * KAPPA * wst3 * (zf / zi));
      let q = 1.0 - zf / zi;
      K = KAPPA * ws * zf * q * q * share;
    }
    let du = (uC(i, j, k + 1) - uC(i, j, k)) * perGap;
    let dv = (vC(i, j, k + 1) - vC(i, j, k)) * perGap;
    let S2 = du * du + dv * dv;
    let N2 = G / thv1 * (thv(ij, k + 1) - thv(ij, k)) * perGap;
    let l = KAPPA * zf / (1.0 + KAPPA * zf / 100.0);
    var loc = 0.0;
    if (N2 < 0.0) {
      loc = l * l * sqrt(S2 - 16.0 * N2) * share;
    } else if (S2 > 0.0 && N2 < 0.25 * S2) {
      let q = 1.0 - N2 / (0.25 * S2);
      loc = l * l * sqrt(S2) * q * q;
    }
    K = min(1000.0, max(K, loc) * sp.mixAmt) + 0.1;
    ground[nxny * ${$e} + ij + n * nxny] = K;
    let m = 0.5 * (colThermo[k].z + colThermo[k + 1].z) * K * dt * perGap;
    cc[n] = m * sp.lev[k].y / colThermo[k].z;
    a[n + 1] = m * sp.lev[k + 1].y / colThermo[k + 1].z;
  }
  for (var n = 0; n < N; n = n + 1) {
    b[n] = 1.0 + a[n] + cc[n];
    if (n > 0) {
      let w = a[n] / b[n - 1];
      b[n] = b[n] - w * cc[n - 1];
      x[n] = x[n] + w * x[n - 1];
    }
  }
  let base = warm[low].xy;
  for (var n = N - 1; n >= 0; n = n - 1) {
    if (n < N - 1) { x[n] = x[n] + cc[n] * x[n + 1]; }
    x[n] = x[n] / b[n];
    let id = low + n * nxny;
    var ww = warm[id];
    ww.x = base.x + x[n].x;
    ww.y = max(0.0, base.y + x[n].y);
    warm[id] = ww;
  }
  return zi;
}

@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let i = i32(gid.x);
  let j = i32(gid.y);
  let nx = i32(sp.nx);
  let ny = i32(sp.ny);
  let nz = i32(sp.nz);
  if (i >= nx || j >= ny) { return; }
  let ij = i + j * nx;
  let o = ij * ${$e};
  findSun(i, j);
  k0 = floorAt(ij);
  // Its lowest open cell.
  let low = ij + k0 * nx * ny;
  if (ground[o] < 1.0) {
    let paint = land[2 * ij + 1];
    let soil = paint.y;
    let c = fillColumn(i, j, ij, soil, cloudColumn(ij, 290.0, 0.0));
    let tAir = warm[low].x * c.exS;
    var ts = select(tAir, paint.x, c.water && paint.x > 0.0);
    let deep = select(tAir, ts, c.water);
    var h = 0.0;
    if (!c.water) {
      for (var n = 0; n < 20; n = n + 1) {
        let fx = energyStep(c, ts, tAir, soil, warm[low].x + c.off, warm[low].y, h, 500.0, 1800.0 * sp.pace, 0.0);
        ts = 0.5 * (ts + fx.ts);
        h = fx.h;
      }
    }
    ground[o] = ts;
    ground[o + 1] = deep;
    ground[o + 2] = soil;
    ground[o + 3] = rainAccum[ij];
    ground[o + 4] = h;
    ground[o + 5] = 500.0;
  }
  let subs = max(1, i32(ceil(sp.dt / 300.0)));
  let h = sp.dt / f32(subs);
  for (var q = 0; q < subs; q = q + 1) {
    let sky = cloudColumn(ij, ground[o], h);
    let rain = max(0.0, rainAccum[ij] - ground[o + 3]);
    ground[o + 3] = rainAccum[ij];
    let mass = colThermo[k0].z * sp.lev[k0].x;
    // Heat, evaporation and mixing over land all run on the sun's clock (stepSurfaceEnergy).
    let water = isWater(ij);
    let clock = h * select(sp.pace, 1.0, water);
    let parts = max(1, i32(ceil(clock / ${gc.toFixed(1)})));
    let span = clock / f32(parts);
    for (var part = 0; part < parts; part = part + 1) {
      let soil = ground[o + 2];
      let c = fillColumn(i, j, ij, soil, sky);
      let fx = energyStep(
        c, ground[o], ground[o + 1], soil, warm[low].x + c.off, warm[low].y,
        ground[o + 4], ground[o + 5], span, span * sp.lev[k0].y,
      );
      if (!c.water) {
        ground[o + 1] = ground[o + 1] + (ground[o] - ground[o + 1]) * span / 86400.0;
        ground[o + 2] = clamp(soil + (rain / f32(parts) - fx.e * span) / 40.0, 0.0, 1.0);
      }
      ground[o] = fx.ts;
      ground[o + 4] = fx.h;
      ground[o + 6] = fx.cdU * sp.drag;
      ground[o + 7] = LV * fx.e;
      var ww = warm[low];
      ww.x = ww.x + fx.h * span / (CP * mass * c.ex1);
      ww.y = max(0.0, ww.y + fx.e * span / mass);
      warm[low] = ww;
      ground[o + 5] = mixColumn(i, j, ij, fx, c, span);
    }
  }
  // Thermals: same kick and random value as stirThermals() on the CPU.
  let flux = ground[o + 4] / (colThermo[k0].z * CP);
  let zi = ground[o + 5];
  if (flux > 0.005 && zi > 100.0 && sp.dxMin <= ${ws}.0) {
    let wStar = pow(G / warm[low].x * flux * zi, 1.0 / 3.0);
    let kick = min(0.5, ${Eu} * flux / wStar * sqrt(min(1.0, sp.dt * wStar / zi)));
    var r = (u32(i + 1) * 73856093u) ^ (u32(j + 1) * 19349663u) ^ (u32(sp.tick + 1.0) * 83492791u);
    r = (r ^ (r >> 16u)) * 0x45d9f3bu;
    r = (r ^ (r >> 16u)) * 0x45d9f3bu;
    r = r ^ (r >> 16u);
    let d = kick * (f32(r & 0xffffu) / 32768.0 - 1.0);
    let bottom = sp.lev[k0].w - 0.5 * sp.lev[k0].x;
    for (var k = k0; k < nz; k = k + 1) {
      if (k > k0 && sp.lev[k].w - select(0.0, bottom, k0 > 0) > 0.5 * zi) { break; }
      let id = ij + k * nx * ny;
      warm[id] = warm[id] + vec4<f32>(d, 0.0, 0.0, 0.0);
    }
  }
  let rate = sp.clearRate * sp.dt;
  if (rate > 0.0) {
    for (var k = k0 + coolFrom(ij); k < nz; k = k + 1) {
      let id = ij + k * nx * ny;
      var ww = warm[id];
      if (ww.z + cold[id].x > 5e-5) { continue; }
      let d = colThermo[k].w - ww.x;
      let st = select(min(d, rate * 0.25), max(d, -rate), d < 0.0);
      ww.x = ww.x + clamp(st, -0.2, 0.2);
      warm[id] = ww;
    }
  }
}
`,p3=`
${xd}
@group(1) @binding(0) var<storage, read_write> u: array<f32>;
@group(1) @binding(1) var<storage, read_write> v: array<f32>;
@group(1) @binding(2) var<storage, read> ground: array<f32>;
@group(1) @binding(3) var<storage, read> colThermo: array<vec4<f32>>;

${jt(4)}
const LEVELS = ${ge};
var<private> x: array<f32, LEVELS>;

fn cell(i: i32, j: i32) -> i32 {
  return near(i, i32(sp.nx)) + near(j, i32(sp.ny)) * i32(sp.nx);
}

/** The one of two columns whose ground is higher: the wind between them starts there. */
fn higher(a: i32, b: i32) -> i32 { return select(a, b, floorAt(b) > floorAt(a)); }

/** Eddy diffusivity n layers over the ground of column c. */
fn eddies(c: i32, n: i32) -> f32 {
  let nxny = i32(sp.nx) * i32(sp.ny);
  return select(0.0, ground[nxny * ${$e} + c + min(n, LEVELS - 1) * nxny], n < LEVELS);
}

/** Solves x, one column of wind faces between cells a and b from layer k0 up. */
fn mixColumn(N: i32, k0: i32, a: i32, b: i32, frame: f32) {
  let drag = 0.5 * (ground[a * ${$e} + 6] + ground[b * ${$e} + 6]) * sp.dt * sp.lev[k0].y;
  var diag: array<f32, LEVELS>;
  var up: array<f32, LEVELS>;
  var lo = 0.0;
  x[0] = x[0] - drag * frame;
  for (var n = 0; n < N; n = n + 1) {
    var c = 0.0;
    var next = 0.0;
    if (n < N - 1) {
      let k = k0 + n;
      let K = 0.5 * (eddies(a, k - floorAt(a)) + eddies(b, k - floorAt(b)));
      let m = 0.5 * (colThermo[k].z + colThermo[k + 1].z) * K * sp.dt * sp.lev[k + 1].z;
      c = m * sp.lev[k].y / colThermo[k].z;
      next = m * sp.lev[k + 1].y / colThermo[k + 1].z;
    }
    up[n] = c;
    diag[n] = 1.0 + lo + c + select(0.0, drag, n == 0);
    if (n > 0) {
      let w = lo / diag[n - 1];
      diag[n] = diag[n] - w * up[n - 1];
      x[n] = x[n] + w * x[n - 1];
    }
    lo = next;
  }
  for (var n = N - 1; n >= 0; n = n - 1) {
    if (n < N - 1) { x[n] = x[n] + up[n] * x[n + 1]; }
    x[n] = x[n] / diag[n];
  }
}

@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let i = i32(gid.x);
  let j = i32(gid.y);
  let nx = i32(sp.nx);
  let ny = i32(sp.ny);
  if (i <= nx && j < ny) {
    let layer = (nx + 1) * ny;
    let top = higher(cell(i - 1, j), cell(i, j));
    let N = mixedOf(top);
    let id = i + (nx + 1) * j + layer * floorAt(top);
    for (var n = 0; n < N; n = n + 1) { x[n] = u[id + n * layer]; }
    mixColumn(N, floorAt(top), cell(i - 1, j), cell(i, j), sp.frameU);
    for (var n = 0; n < N; n = n + 1) { u[id + n * layer] = x[n]; }
  }
  if (i < nx && j <= ny) {
    let layer = nx * (ny + 1);
    let top = higher(cell(i, j - 1), cell(i, j));
    let N = mixedOf(top);
    let id = i + nx * j + layer * floorAt(top);
    for (var n = 0; n < N; n = n + 1) { x[n] = v[id + n * layer]; }
    mixColumn(N, floorAt(top), cell(i, j - 1), cell(i, j), sp.frameV);
    for (var n = 0; n < N; n = n + 1) { v[id + n * layer] = x[n]; }
  }
}
`,Ln=480,y3=12,x3=.002,w3=8e-4;function g3(n,t){const e=Math.max(1,Math.ceil(t/y3)),a=t/e,o=(i,s)=>Math.floor((i+s)/Ln),r=[];for(let i=0;i<e;i++){const s=n+i*a;r.push({dt:a,resetA:o(s,0)!==o(s+a,0),resetB:o(s,Ln/2)!==o(s+a,Ln/2)})}return r}function v3(n){const t=(n%Ln+Ln)%Ln/Ln,e=(a,o)=>{const r=Math.min(1,Math.max(0,(t-a)/(o-a)));return r*r*(3-2*r)};return e(.19,.31)*(1-e(.69,.81))}function Es(n,t){return Math.min(n,t)>=96?2:1}const _s=`
struct Trace {
  nx: f32, ny: f32, nz: f32, dt: f32,
  dx: f32, dy: f32, dz: f32, stride: f32,
  resetA: f32, resetB: f32, dry: f32, wet: f32,
  dnx: f32, dny: f32, dnz: f32, shareA: f32,
  // 1 when opposite sides of the map are joined.
  // Then: slices of the packed distances, 1 when all layers are equally thick, cells of clear air taken as one.
  wrap: f32, slices: f32, even: f32, block: f32,
  lev: array<vec4<f32>, ${re}>,
  // What each slice of the picture shows, see sliceTable().
  rows: array<vec4<f32>, ${re}>,
};
@group(0) @binding(0) var<uniform> par: Trace;

/** A cell of the grid for one that may lie past its edge: the far side when wrapped, else the edge cell. */
fn inGrid(c: vec3<i32>) -> vec3<i32> {
  let n = vec3<i32>(i32(par.nx), i32(par.ny), i32(par.nz));
  let none = vec3<i32>(0);
  let side = vec3<i32>(i32(par.wrap) * n.xy, 0);
  let q = c + select(none, side, c < none) - select(none, side, c >= n);
  return clamp(q, none, n - 1);
}
`,b3=`
${_s}
@group(1) @binding(0) var<storage, read> u: array<f32>;
@group(1) @binding(1) var<storage, read> v: array<f32>;
@group(1) @binding(2) var<storage, read> w: array<f32>;
@group(1) @binding(3) var<storage, read> srcA: array<vec4<f32>>;
@group(1) @binding(4) var<storage, read> srcB: array<vec4<f32>>;
@group(1) @binding(5) var<storage, read_write> dstA: array<vec4<f32>>;
@group(1) @binding(6) var<storage, read_write> dstB: array<vec4<f32>>;
@group(1) @binding(7) var<storage, read> mask: array<f32>;
${sr}

fn windAt(c: vec3<i32>) -> vec3<f32> {
  let n = vec3<i32>(i32(par.nx), i32(par.ny), i32(par.nz));
  let q = inGrid(c);
  let iu = q.x + (n.x + 1) * (q.y + n.y * q.z);
  let iv = q.x + n.x * (q.y + (n.y + 1) * q.z);
  let iw = q.x + n.x * (q.y + n.y * q.z);
  return 0.5 * vec3<f32>(u[iu] + u[iu + 1], v[iv] + v[iv + n.x], w[iw] + w[iw + n.x * n.y]);
}

/** Wind at a place given in cells. */
fn wind(p: vec3<f32>) -> vec3<f32> {
  let b = floor(p);
  let f = p - b;
  let c = vec3<i32>(b);
  let x00 = mix(windAt(c), windAt(c + vec3<i32>(1, 0, 0)), f.x);
  let x10 = mix(windAt(c + vec3<i32>(0, 1, 0)), windAt(c + vec3<i32>(1, 1, 0)), f.x);
  let x01 = mix(windAt(c + vec3<i32>(0, 0, 1)), windAt(c + vec3<i32>(1, 0, 1)), f.x);
  let x11 = mix(windAt(c + vec3<i32>(0, 1, 1)), windAt(c + vec3<i32>(1, 1, 1)), f.x);
  return mix(mix(x00, x10, f.y), mix(x01, x11, f.y), f.z);
}

/** Place in cells, some metres back from cell c. */
fn goBack(c: vec3<i32>, way: vec3<f32>) -> vec3<f32> {
  var to = vec3<f32>(c) - way / vec3<f32>(par.dx, par.dy, par.dz);
  if (par.even < 0.5) {
    // Between which two layers that height lies.
    let last = i32(par.nz) - 1;
    let z = clamp(par.lev[c.z].w - way.z, par.lev[0].w, par.lev[last].w);
    var lo = 0;
    var hi = last;
    for (var n = 0; n < 7; n = n + 1) {
      let mid = (lo + hi) / 2;
      let under = par.lev[mid].w <= z;
      lo = select(lo, mid, under);
      hi = select(mid, max(hi, mid + 1), under);
    }
    lo = min(lo, last - 1);
    to.z = f32(lo) + (z - par.lev[lo].w) * par.lev[lo + 1].z;
  }
  return to;
}

@compute @workgroup_size(8, 8, 4)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let c = vec3<i32>(id);
  let n = vec3<i32>(i32(par.nx), i32(par.ny), i32(par.nz));
  if (any(c >= n)) { return; }
  // In clear air, where nothing is drawn yet, straight back will do.
  var way = par.dt * windAt(c);
  if (par.block < 1.5 || detailAt(c.x, c.y, c.z) > 0.5) { way = par.dt * wind(goBack(c, 0.5 * way)); }
  let back = goBack(c, way);
  let top = vec3<f32>(n - 1);
  // On a wrapped map the way back runs on past the edge. No step is as long as a map.
  let room = vec3<f32>(par.wrap * vec2<f32>(par.nx, par.ny) * 0.5, 0.0);
  let q = clamp(back, -room, top + room);
  let b = vec3<i32>(floor(q));
  let f = q - vec3<f32>(b);
  var a4 = vec4<f32>(0.0);
  var b4 = vec4<f32>(0.0);
  for (var e = 0; e < 8; e = e + 1) {
    let o = vec3<i32>(e & 1, (e >> 1) & 1, e >> 2);
    let g = mix(1.0 - f, f, vec3<f32>(o));
    let s = inGrid(b + o);
    let at = s.x + n.x * (s.y + n.y * s.z);
    a4 = a4 + g.x * g.y * g.z * srcA[at];
    b4 = b4 + g.x * g.y * g.z * srcB[at];
  }
  // Air from outside the map comes in level, at the height it always had.
  let outside = par.wrap < 0.5 && (back.x < -0.5 || back.y < -0.5 || back.x > top.x + 0.5 || back.y > top.y + 0.5);
  a4.w = select(a4.w, 0.0, outside);
  // Mixing slowly makes lifted air part of the layer it now sits in.
  a4.w = a4.w * (1.0 - par.dt / 5400.0) + way.z;
  let a = select(a4.xyz + way, vec3<f32>(0.0), par.resetA > 0.5);
  let d = select(b4.xyz + way, vec3<f32>(0.0), par.resetB > 0.5);
  let cid = c.x + n.x * (c.y + n.y * c.z);
  dstA[cid] = vec4<f32>(a, a4.w);
  dstB[cid] = vec4<f32>(d, 0.0);
}
`,M3=`
${_s}
@group(1) @binding(0) var<storage, read> traceA: array<vec4<f32>>;
@group(1) @binding(1) var<storage, read> traceB: array<vec4<f32>>;
@group(1) @binding(2) var<storage, read_write> outAir: array<u32>;
${jt(3)}
fn cellAt(c: vec3<i32>) -> i32 {
  let q = inGrid(c);
  return q.x + i32(par.nx) * (q.y + i32(par.ny) * q.z);
}

/** How much closer together the pattern lies here than where it started, log2. */
fn squeeze(c: vec3<i32>, useA: bool) -> f32 {
  var sum = 0.0;
  let k = clamp(c.z, 0, i32(par.nz) - 1);
  let twice = vec3<f32>(2.0 * par.dx, 2.0 * par.dy, 1.0 / par.lev[k].z + 1.0 / par.lev[k + 1].z);
  for (var a = 0; a < 3; a = a + 1) {
    var o = vec3<i32>(0);
    o[a] = 1;
    let hi = cellAt(c + o);
    let lo = cellAt(c - o);
    let d = select(traceB[hi].xyz - traceB[lo].xyz, traceA[hi].xyz - traceA[lo].xyz, useA);
    var g = -d / twice[a];
    g[a] = g[a] + 1.0;
    sum = sum + dot(g, g);
  }
  return 0.5 * log2(max(sum / 3.0, 1.0));
}

@compute @workgroup_size(256, 1, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let s = i32(par.stride);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  let mx = nx / s;
  let my = ny / s;
  let rows = i32(par.slices);
  let total = mx * my * rows;
  let at = i32(id.x);
  if (at >= total) { return; }
  let i = at % mx;
  let row = (at / mx) % rows;
  let slice = select(par.rows[row], vec4<f32>(f32(row), 0.0, 0.0, 0.0), par.even > 0.5);
  let k = i32(slice.x);
  let over = nx * ny * (min(k + 1, nz - 1) - k);
  let j = my - 1 - at / (mx * rows);
  var a = vec4<f32>(0.0);
  var b = vec4<f32>(0.0);
  for (var q = 0; q < s; q = q + 1) {
    for (var p = 0; p < s; p = p + 1) {
      let ij = i * s + p + nx * (j * s + q);
      // Inside a hill the lowest open cell stands in.
      let c = ij + nx * ny * max(k, floorAt(ij));
      let above = select(c, ij + nx * ny * k + over, k >= floorAt(ij));
      a = a + mix(traceA[c], traceA[above], slice.y);
      b = b + mix(traceB[c], traceB[above], slice.y);
    }
  }
  a = a / f32(s * s);
  b = b / f32(s * s);
  let mid = vec3<i32>(i * s, j * s, k);
  let tight = max(select(0.0, squeeze(mid, true), par.shareA > 0.0), select(0.0, squeeze(mid, false), par.shareA < 1.0));
  outAir[at * 2] = pack2x16float(vec2<f32>(a.x, a.z));
  outAir[at * 2 + 1] = pack2x16float(vec2<f32>(-a.y, a.w));
  outAir[(total + at) * 2] = pack2x16float(vec2<f32>(b.x, b.z));
  outAir[(total + at) * 2 + 1] = pack2x16float(vec2<f32>(-b.y, tight));
}
`,k3=`
${_s}
@group(1) @binding(0) var<storage, read> warm: array<vec4<f32>>;
@group(1) @binding(1) var<storage, read> cold: array<vec4<f32>>;
@group(1) @binding(2) var<storage, read> colThermo: array<vec4<f32>>;
@group(1) @binding(3) var<storage, read> u: array<f32>;
@group(1) @binding(4) var<storage, read> v: array<f32>;
@group(1) @binding(5) var<storage, read> w: array<f32>;
@group(1) @binding(6) var<storage, read_write> outEdge: array<u32>;
${jt(7)}
fn edgeOf(i: i32, j: i32, layer: i32) -> vec3<f32> {
  let nx = i32(par.nx);
  // Inside a hill the lowest open cell stands in.
  let k = max(layer, floorAt(i + nx * j));
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  let c = i + nx * (j + ny * k);
  let a = warm[c];
  let ice = cold[c];
  let th = colThermo[k];
  let T = a.x * th.y;
  let Tc = T - 273.15;
  let e = 611.2 * exp(17.67 * Tc / (Tc + 243.5));
  let qs = 0.622 * e / max(1.0, th.x - e);
  let excess = select(min(a.y - qs, 0.0) / par.dry, a.z / par.wet, a.z > 1e-7);
  let up = 0.5 * (w[c] + w[c + nx * ny]);
  let load = a.z + a.w + ice.x + ice.y + ice.z + ice.w;
  let env = colThermo[k + nz];
  let buoy = 9.81 * ((a.x - th.w) / th.w + 0.61 * (a.y - env.x) - load);
  // Warm, freely rising air boils. Falling air and rain-filled air break up too.
  let smooth_ = (1.0 - smoothstep(0.004, 0.05, buoy)) * smoothstep(-1.5, 0.5, up) * (1.0 - smoothstep(0.0005, 0.003, a.w));
  let low = inGrid(vec3<i32>(i - 1, j - 1, k));
  let high = inGrid(vec3<i32>(i + 1, j + 1, k));
  let il = low.x;
  let ir = high.x;
  let jl = low.y;
  let jr = high.y;
  // Two cells apart, or one against an edge that is not joined to the other side.
  let apart = 2.0 - (1.0 - par.wrap) * vec2<f32>(f32(i == 0 || i == nx - 1), f32(j == 0 || j == ny - 1));
  let dv = v[ir + nx * (j + (ny + 1) * k)] - v[il + nx * (j + (ny + 1) * k)];
  let du = u[i + (nx + 1) * (jr + ny * k)] - u[i + (nx + 1) * (jl + ny * k)];
  let spin = dv / (apart.x * par.dx) - du / (apart.y * par.dy);
  return clamp(vec3<f32>(0.5 + 0.5 * excess, smooth_, 0.5 + spin * 12.5), vec3<f32>(0.0), vec3<f32>(1.0));
}

@compute @workgroup_size(256, 1, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  let mx = i32(par.dnx);
  let my = i32(par.dny);
  let mz = i32(par.dnz);
  let at = i32(id.x);
  if (at >= mx * my * mz) { return; }
  let i = min(nx - 1, (at % mx) * max(1, nx / mx));
  let slice = par.rows[(at / mx) % mz];
  let k = i32(slice.x);
  let j = min(ny - 1, (my - 1 - at / (mx * mz)) * max(1, ny / my));
  var e = edgeOf(i, j, k);
  if (slice.y > 0.0) { e = mix(e, edgeOf(i, j, min(k + 1, nz - 1)), slice.y); }
  let q = vec3<u32>(e * 255.0 + 0.5);
  outEdge[at] = q.x | (q.y << 8u) | (q.z << 16u) | (255u << 24u);
}
`,Ve=16,He=16,q3=9.81,Rs=72,me=Rs+8*re,Bs=256,z3=65535,wd=n=>{const t=Math.max(1,Math.ceil(n/Bs)),e=Math.ceil(t/z3);return[Math.ceil(t/e),e]},Ee=pt,A3=`
${Ee}
@group(1) @binding(0) var<storage, read> warm: array<vec4<f32>>;
@group(1) @binding(1) var<storage, read> thetaEnv: array<f32>;
@group(1) @binding(2) var<storage, read> qvEnv: array<f32>;
@group(1) @binding(3) var<storage, read_write> w: array<f32>;
@group(1) @binding(4) var<storage, read> cold: array<vec4<f32>>;
${jt(5)}

@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  if (i >= nx || j >= ny) { return; }
  let dt = par.dt;
  let g = par.g;
  // The face under the lowest open cell is the ground.
  for (var k: i32 = floorAt(i + nx * j) + 1; k < nz; k = k + 1) {
    let ida = i + nx * (j + ny * (k - 1));
    let idb = i + nx * (j + ny * k);
    let thv0 = 0.5 * (thetaEnv[ida] * (1.0 + 0.608 * qvEnv[ida]) + thetaEnv[idb] * (1.0 + 0.608 * qvEnv[idb]));
    let a = warm[ida];
    let b = warm[idb];
    let thv = 0.5 * (a.x * (1.0 + 0.608 * a.y) + b.x * (1.0 + 0.608 * b.y));
    let qcc = 0.5 * (a.z + b.z);
    let qrr = 0.5 * (a.w + b.w);
    let ice = 0.5 * dot(cold[ida] + cold[idb], vec4<f32>(1.0));
    let buoy = g * ((thv - thv0) / max(1.0, thv0) - qcc -
      (qrr + ice) * par.coldPool);
    let wid = i + nx * (j + ny * k);
    w[wid] = w[wid] + buoy * dt;
  }
}
`,gd=n=>`
${Ee}
@group(1) @binding(0) var<storage, read> u: array<f32>;
@group(1) @binding(1) var<storage, read> v: array<f32>;
@group(1) @binding(2) var<storage, read> w: array<f32>;
@group(1) @binding(3) var<storage, read_write> uOut: array<f32>;
@group(1) @binding(4) var<storage, read> mask: array<f32>;
${n?lr:`@group(1) @binding(5) var<storage, read> coarse: array<f32>;
${cr("u")}
${jt(6)}`}
${qs("u")}
@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  var i = i32(id.x);
  var j = i32(id.y);
  let k = i32(id.z);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  let nxu = i32(par.nxPlus1);
  let nyv = i32(par.nyPlus1);
${n?`  let across = anchors(nxu);
  let deep = anchors(ny);
  if (i >= across || j >= deep || k >= nz) { return; }
  if (!anchorUsed(i, j, k)) { return; }
  let at = i + across * (j + deep * k);
  i = min(i * i32(par.block), nxu - 1);
  j = min(j * i32(par.block), ny - 1);`:"  if (i >= nxu || j >= ny || k >= nz) { return; }"}
  let fid = i + nxu * (j + ny * k);
  let uc = u[fid];
  let iL = nearCell(i - 1, nx);
  let iR = nearCell(i, nx);
${n?"":`  // Still inside a hill.
  if (k < max(floorAt(iL + nx * j), floorAt(iR + nx * j))) {
    uOut[fid] = 0.0;
    return;
  }
  if (par.block > 1.5 && max(detailAt(iL, j, k), detailAt(iR, j, k)) < 0.5) {
    uOut[fid] = betweenAnchors(vec3<i32>(nxu, ny, nz), i, j, k);
    return;
  }`}
  let vc = 0.25 * (v[iL + nx * (j + nyv * k)] + v[iR + nx * (j + nyv * k)] +
                   v[iL + nx * (j + 1 + nyv * k)] + v[iR + nx * (j + 1 + nyv * k)]);
  let wc = 0.25 * (w[iL + nx * (j + ny * k)] + w[iR + nx * (j + ny * k)] +
                   w[iL + nx * (j + ny * (k + 1))] + w[iR + nx * (j + ny * (k + 1))]);
  let x = f32(i) - (uc * par.dt) / par.dx;
  let y = f32(j) - (vc * par.dt) / par.dy;
  let z = f32(k) - (wc * par.dt) * par.lev[k].y;
  // Outflow leaves the domain. Keep the face wind, matching the CPU clamp,
  // instead of writing a zero wall that the corner then turns into lift.
  uOut[${n?"at":"fid"}] = sampleWind(vec3<i32>(nxu, ny, nz), vec2<i32>(nx, ny), vec3<f32>(x, y, z));
}
`,vd=n=>`
${Ee}
@group(1) @binding(0) var<storage, read> u: array<f32>;
@group(1) @binding(1) var<storage, read> v: array<f32>;
@group(1) @binding(2) var<storage, read> w: array<f32>;
@group(1) @binding(3) var<storage, read_write> vOut: array<f32>;
@group(1) @binding(4) var<storage, read> mask: array<f32>;
${n?lr:`@group(1) @binding(5) var<storage, read> coarse: array<f32>;
${cr("v")}
${jt(6)}`}
${qs("v")}
@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  var i = i32(id.x);
  var j = i32(id.y);
  let k = i32(id.z);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  let nyv = i32(par.nyPlus1);
${n?`  let across = anchors(nx);
  let deep = anchors(nyv);
  if (i >= across || j >= deep || k >= nz) { return; }
  if (!anchorUsed(i, j, k)) { return; }
  let at = i + across * (j + deep * k);
  i = min(i * i32(par.block), nx - 1);
  j = min(j * i32(par.block), nyv - 1);`:"  if (i >= nx || j >= nyv || k >= nz) { return; }"}
  let fid = i + nx * (j + nyv * k);
  let vc = v[fid];
  let nu = i32(par.nxPlus1);
  let jB = nearCell(j - 1, ny);
  let jT = nearCell(j, ny);
${n?"":`  if (k < max(floorAt(i + nx * jB), floorAt(i + nx * jT))) {
    vOut[fid] = 0.0;
    return;
  }
  if (par.block > 1.5 && max(detailAt(i, jB, k), detailAt(i, jT, k)) < 0.5) {
    vOut[fid] = betweenAnchors(vec3<i32>(nx, nyv, nz), i, j, k);
    return;
  }`}
  let uc = 0.25 * (u[i + nu * (jB + ny * k)] + u[(i + 1) + nu * (jB + ny * k)] +
                   u[i + nu * (jT + ny * k)] + u[(i + 1) + nu * (jT + ny * k)]);
  let wc = 0.25 * (w[i + nx * (jB + ny * k)] + w[i + nx * (jT + ny * k)] +
                   w[i + nx * (jB + ny * (k + 1))] + w[i + nx * (jT + ny * (k + 1))]);
  let x = f32(i) - (uc * par.dt) / par.dx;
  let y = f32(j) - (vc * par.dt) / par.dy;
  let z = f32(k) - (wc * par.dt) * par.lev[k].y;
  vOut[${n?"at":"fid"}] = sampleWind(vec3<i32>(nx, nyv, nz), vec2<i32>(nx, ny), vec3<f32>(x, y, z));
}
`,bd=n=>`
${Ee}
@group(1) @binding(0) var<storage, read> u: array<f32>;
@group(1) @binding(1) var<storage, read> v: array<f32>;
@group(1) @binding(2) var<storage, read> w: array<f32>;
@group(1) @binding(3) var<storage, read_write> wOut: array<f32>;
@group(1) @binding(4) var<storage, read> mask: array<f32>;
${n?lr:`@group(1) @binding(5) var<storage, read> coarse: array<f32>;
${cr("w")}
${jt(6)}`}
${qs("w")}
@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  var i = i32(id.x);
  var j = i32(id.y);
  let k = i32(id.z);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  let nzw = i32(par.nzPlus1);
${n?`  let across = anchors(nx);
  let deep = anchors(ny);
  if (i >= across || j >= deep || k >= nz) { return; }
  if (!anchorUsed(i, j, k)) { return; }
  let at = i + across * (j + deep * k);
  i = min(i * i32(par.block), nx - 1);
  j = min(j * i32(par.block), ny - 1);`:"  if (i >= nx || j >= ny || k >= nzw) { return; }"}
  let fid = i + nx * (j + ny * k);
  if (k == 0 || k == nz${n?"":" || k < floorAt(i + nx * j)"}) {
    wOut[${n?"at":"fid"}] = 0.0;
    return;
  }
${n?"":`  if (par.block > 1.5 && max(detailAt(i, j, k - 1), detailAt(i, j, k)) < 0.5) {
    wOut[fid] = betweenAnchors(vec3<i32>(nx, ny, nzw), i, j, k);
    return;
  }`}
  let wc = w[fid];
  let uc = 0.25 * (u[i + i32(par.nxPlus1) * (j + ny * (k - 1))] +
                   u[(i + 1) + i32(par.nxPlus1) * (j + ny * (k - 1))] +
                   u[i + i32(par.nxPlus1) * (j + ny * k)] +
                   u[(i + 1) + i32(par.nxPlus1) * (j + ny * k)]);
  let vc = 0.25 * (v[i + nx * (j + i32(par.nyPlus1) * (k - 1))] +
                   v[i + nx * (j + 1 + i32(par.nyPlus1) * (k - 1))] +
                   v[i + nx * (j + i32(par.nyPlus1) * k)] +
                   v[i + nx * (j + 1 + i32(par.nyPlus1) * k)]);
  let x = f32(i) - (uc * par.dt) / par.dx;
  let y = f32(j) - (vc * par.dt) / par.dy;
  let z = f32(k) - (wc * par.dt) * par.lev[k].z;
  wOut[${n?"at":"fid"}] = sampleWind(vec3<i32>(nx, ny, nzw), vec2<i32>(nx, ny), vec3<f32>(x, y, z));
}
`,S3=`
${Ee}
@group(1) @binding(0) var<storage, read> u: array<f32>;
@group(1) @binding(1) var<storage, read> v: array<f32>;
@group(1) @binding(2) var<storage, read> w: array<f32>;
@group(1) @binding(3) var<storage, read> rho0: array<f32>;
@group(1) @binding(4) var<storage, read> rho0w: array<f32>;
@group(1) @binding(5) var<storage, read_write> div: array<f32>;
${jt(6)}
@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let k = i32(id.z);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  if (i >= nx || j >= ny || k >= nz) { return; }
  let fid = i + nx * (j + ny * k);
  let rho = rho0[k];
  let rhowB = rho0w[k];
  let rhowT = rho0w[k + 1];
  let invDx = par.invDx;
  let invDy = par.invDy;
  let invDz = par.lev[k].y;
  let nu = i32(par.nxPlus1);
  let nv = i32(par.nyPlus1);
  let du = rho * (u[(i + 1) + nu * (j + ny * k)] - u[i + nu * (j + ny * k)]) * invDx;
  let dv = rho * (v[i + nx * (j + 1 + nv * k)] - v[i + nx * (j + nv * k)]) * invDy;
  let dw = (rhowT * w[i + nx * (j + ny * (k + 1))] - rhowB * w[i + nx * (j + ny * k)]) * invDz;
  let kin = du + dv + dw;
  div[fid] = select(kin * par.invDt, 0.0, k < floorAt(i + nx * j));
}
`,C3=`
${Ee}
@group(1) @binding(0) var<storage, read_write> p: array<f32>;
@group(1) @binding(1) var<storage, read> rhs: array<f32>;
@group(1) @binding(2) var<storage, read> rho0: array<f32>;
@group(1) @binding(3) var<storage, read> rho0w: array<f32>;
@group(1) @binding(4) var<storage, read_write> pNext: array<f32>;

@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let k = i32(id.z);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  if (i >= nx || j >= ny || k >= nz) { return; }
  let fid = i + nx * (j + ny * k);
  let rho = rho0[k];
  let rhowB = rho0w[k];
  let rhowT = rho0w[k + 1];
  let dx2 = par.dx * par.dx;
  let dy2 = par.dy * par.dy;
  let dz2 = par.dz * par.dz;
  let diag = (2.0 * rho) / dx2 + (2.0 * rho) / dy2 + rhowT / dz2 + rhowB / dz2;
  let invDiag = 1.0 / diag;
  let rhoDx = rho / dx2;
  let rhoDy = rho / dy2;
  let rT = rhowT / dz2;
  let rB = rhowB / dz2;
  let ip = nearCell(i + 1, nx);
  let im = nearCell(i - 1, nx);
  let jp = nearCell(j + 1, ny);
  let jm = nearCell(j - 1, ny);
  let kp = min(k + 1, nz - 1);
  let km = max(k - 1, 0);
  let sum =
    rhoDx * (p[ip + nx * (j + ny * k)] + p[im + nx * (j + ny * k)]) +
    rhoDy * (p[i + nx * (jp + ny * k)] + p[i + nx * (jm + ny * k)]) +
    rT * p[i + nx * (j + ny * kp)] +
    rB * p[i + nx * (j + ny * km)];
  pNext[fid] = (sum - rhs[fid]) * invDiag;
}
`,j3=`
${Ee}
@group(1) @binding(0) var<storage, read> p: array<f32>;
@group(1) @binding(1) var<storage, read> rho0: array<f32>;
@group(1) @binding(2) var<storage, read_write> u: array<f32>;
@group(1) @binding(3) var<storage, read_write> v: array<f32>;
@group(1) @binding(4) var<storage, read_write> w: array<f32>;
${jt(5)}
@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let k = i32(id.z);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  if (i >= nx || j >= ny || k >= nz) { return; }
  let base = i + nx * (j + ny * k);
  let rho = rho0[k];
  let invDx = par.invDx;
  let invDy = par.invDy;
  let invDz = par.lev[k].z;
  let dt = par.dt;
  let nu = i32(par.nxPlus1);
  let nv = i32(par.nyPlus1);
  let ground = floorAt(i + nx * j);
  // Match FluidSolver: u -= dt * grad(p). Density stays in the Poisson
  // operator only. Dividing the correction by rho overshoots the projection
  // and the wind grows without bound.
  // Wrapped, face 0 lies between the last cell and the first. joinEdges copies it.
  if (i > 0 || par.wrap > 0.5) {
    let uid = i + nu * (j + ny * k);
    let west = nearCell(i - 1, nx);
    let grad = (p[base] - p[base - i + west]) * invDx;
    u[uid] = select(u[uid] - grad * dt, 0.0, k < max(ground, floorAt(west + nx * j)));
  }
  if (j > 0 || par.wrap > 0.5) {
    let vid = i + nx * (j + nv * k);
    let south = nearCell(j - 1, ny);
    let grad = (p[base] - p[base + nx * (south - j)]) * invDy;
    v[vid] = select(v[vid] - grad * dt, 0.0, k < max(ground, floorAt(i + nx * south)));
  }
  if (k > 0) {
    let wid = i + nx * (j + ny * k);
    let grad = (p[base] - p[base - nx * ny]) * invDz;
    // The wind through the ground itself was set by the slope.
    w[wid] = select(select(w[wid], 0.0, k < ground), w[wid] - grad * dt, k > ground);
  }
  // rho stays bound so the pipeline layout matches the other projection kernels.
  if (rho < -1.0e20) { u[0] = rho; }
}
`,T3=`
${Ee}
@group(1) @binding(0) var<storage, read> u: array<f32>;
@group(1) @binding(1) var<storage, read_write> uOut: array<f32>;
${jt(2)}
@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let k = i32(id.z);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  let nu = i32(par.nxPlus1);
  if (i >= nu || j >= ny || k >= nz) { return; }
  let fid = i + nu * (j + ny * k);
  if ((i < 1 || i >= nx) && par.wrap < 0.5) {
    uOut[fid] = u[fid];
    return;
  }
  // Faces 0 and nx only get here on a wrapped map, where they are the same face.
  let iL = select(i - 1, nx - 1, i == 0) + nu * (j + ny * k);
  let iR = select(i + 1, 1, i == nx) + nu * (j + ny * k);
  let jB = i + nu * (nearCell(j - 1, ny) + ny * k);
  let jT = i + nu * (nearCell(j + 1, ny) + ny * k);
  let lap =
    (u[iR] - 2.0 * u[fid] + u[iL]) * par.invDx * par.invDx +
    (u[jT] - 2.0 * u[fid] + u[jB]) * par.invDy * par.invDy;
  let ground = max(floorAt(nearCell(i, nx) + nx * j), floorAt(nearCell(i - 1, nx) + nx * j));
  uOut[fid] = select(u[fid] + par.nuMom * lap * par.dt, u[fid], k < ground);
}
`,P3=`
${Ee}
@group(1) @binding(0) var<storage, read> v: array<f32>;
@group(1) @binding(1) var<storage, read_write> vOut: array<f32>;
${jt(2)}
@compute @workgroup_size(16, 16, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = i32(id.x);
  let j = i32(id.y);
  let k = i32(id.z);
  let nx = i32(par.nx);
  let ny = i32(par.ny);
  let nz = i32(par.nz);
  let nv = i32(par.nyPlus1);
  if (i >= nx || j >= nv || k >= nz) { return; }
  let fid = i + nx * (j + nv * k);
  if ((j < 1 || j >= ny) && par.wrap < 0.5) {
    vOut[fid] = v[fid];
    return;
  }
  let iL = nearCell(i - 1, nx) + nx * (j + nv * k);
  let iR = nearCell(i + 1, nx) + nx * (j + nv * k);
  let jB = i + nx * (select(j - 1, ny - 1, j == 0) + nv * k);
  let jT = i + nx * (select(j + 1, 1, j == ny) + nv * k);
  let lap =
    (v[iR] - 2.0 * v[fid] + v[iL]) * par.invDx * par.invDx +
    (v[jT] - 2.0 * v[fid] + v[jB]) * par.invDy * par.invDy;
  let ground = max(floorAt(i + nx * nearCell(j, ny)), floorAt(i + nx * nearCell(j - 1, ny)));
  vOut[fid] = select(v[fid] + par.nuMom * lap * par.dt, v[fid], k < ground);
}
`,F3=`
${Ee}
@group(1) @binding(0) var<storage, read> src: array<f32>;
@group(1) @binding(1) var<storage, read_write> dst: array<f32>;

@compute @workgroup_size(256, 1, 1)
fn main(@builtin(global_invocation_id) id: vec3<u32>, @builtin(num_workgroups) groups: vec3<u32>) {
  let idx = i32(id.x + 256u * groups.x * id.y);
  let n = i32(arrayLength(&src));
  if (idx >= n) { return; }
  dst[idx] = src[idx];
}
`,E3={seekDetail:{wgsl:_f(pt),entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!1},{binding:4,readonly:!0}]},spreadDetail:{wgsl:Rf(pt),entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!1}]},buoyancy:{wgsl:A3,entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!1},{binding:4,readonly:!0},{binding:5,readonly:!0}]},advectU:{wgsl:gd(!1),entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!1},{binding:4,readonly:!0},{binding:5,readonly:!0},{binding:6,readonly:!0}]},anchorU:{wgsl:gd(!0),entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!1},{binding:4,readonly:!0}]},advectV:{wgsl:vd(!1),entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!1},{binding:4,readonly:!0},{binding:5,readonly:!0},{binding:6,readonly:!0}]},anchorV:{wgsl:vd(!0),entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!1},{binding:4,readonly:!0}]},advectW:{wgsl:bd(!1),entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!1},{binding:4,readonly:!0},{binding:5,readonly:!0},{binding:6,readonly:!0}]},anchorW:{wgsl:bd(!0),entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!1},{binding:4,readonly:!0}]},fillDiv:{wgsl:S3,entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!0},{binding:4,readonly:!0},{binding:5,readonly:!1},{binding:6,readonly:!0}]},jacobi:{wgsl:C3,entry:"main",storage:[{binding:0,readonly:!1},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!0},{binding:4,readonly:!1}]},columnPressure:{wgsl:Wx,entry:"main",storage:[{binding:0,readonly:!1},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!0},{binding:4,readonly:!1}]},coarseColumnPressure:{wgsl:$x,entry:"main",storage:[{binding:0,readonly:!1},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!0},{binding:4,readonly:!1}]},correctVel:{wgsl:j3,entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!1},{binding:3,readonly:!1},{binding:4,readonly:!1},{binding:5,readonly:!0}]},advectScalars:{wgsl:Zw(pt),entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!0},{binding:4,readonly:!1},{binding:5,readonly:!0},{binding:6,readonly:!0}]},terrainLift:{wgsl:Af(pt),entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!1},{binding:3,readonly:!0}]},terrainWind:{wgsl:zf(pt),entry:"main",storage:[{binding:0,readonly:!1},{binding:1,readonly:!1},{binding:2,readonly:!0}]},terrainAir:{wgsl:Sf(pt),entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!1},{binding:3,readonly:!1},{binding:4,readonly:!1},{binding:5,readonly:!0},{binding:6,readonly:!0}]},terrainSlope:{wgsl:Cf(pt),entry:"main",storage:[{binding:0,readonly:!1},{binding:1,readonly:!1},{binding:2,readonly:!0},{binding:3,readonly:!0},{binding:4,readonly:!0}]},copy:{wgsl:F3,entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!1}]},packWarm:{wgsl:Mx,entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!0},{binding:4,readonly:!1}]},unpackWarm:{wgsl:kx,entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!1},{binding:2,readonly:!1},{binding:3,readonly:!1},{binding:4,readonly:!1}]},packCold:{wgsl:qx,entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!0},{binding:4,readonly:!1}]},unpackCold:{wgsl:zx,entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!1},{binding:2,readonly:!1},{binding:3,readonly:!1},{binding:4,readonly:!1}]},lids:{wgsl:Tx,entry:"main",storage:[{binding:0,readonly:!1},{binding:1,readonly:!0}]},windReduce:{wgsl:Px,entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!1}]},groundAir:{wgsl:Fx,entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!1}]},vortexForce:{wgsl:Im(pt),entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!1},{binding:4,readonly:!1}]},coriolis:{wgsl:Ex,entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!0},{binding:4,readonly:!1},{binding:5,readonly:!1},{binding:6,readonly:!0}]},sponge:{wgsl:Bx,entry:"main",storage:[{binding:0,readonly:!1},{binding:1,readonly:!1},{binding:2,readonly:!1},{binding:3,readonly:!1},{binding:4,readonly:!0},{binding:5,readonly:!0},{binding:6,readonly:!0}]},joinEdges:{wgsl:_x,entry:"main",storage:[{binding:0,readonly:!1},{binding:1,readonly:!1}]},shiftFrame:{wgsl:Rx,entry:"main",storage:[{binding:0,readonly:!1},{binding:1,readonly:!1},{binding:2,readonly:!1},{binding:3,readonly:!1}]},freshAir:{wgsl:tw,entry:"main",storage:[{binding:0,readonly:!1},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!1},{binding:4,readonly:!1},{binding:5,readonly:!0},{binding:6,readonly:!0}]},openEdges:{wgsl:By(pt),entry:"main",storage:[{binding:0,readonly:!1},{binding:1,readonly:!1},{binding:2,readonly:!0},{binding:3,readonly:!0},{binding:4,readonly:!1},{binding:5,readonly:!0}]},balanceEdges:{wgsl:Ly(pt),entry:"main",storage:[{binding:0,readonly:!1},{binding:1,readonly:!1},{binding:2,readonly:!0},{binding:3,readonly:!0},{binding:4,readonly:!1},{binding:5,readonly:!0}]},inflowAir:{wgsl:Iy(pt),entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!1},{binding:3,readonly:!0},{binding:4,readonly:!1}]},moisture:{wgsl:Lx,entry:"main",storage:[{binding:0,readonly:!1},{binding:1,readonly:!0},{binding:2,readonly:!0}]},profileRestore:{wgsl:Ix,entry:"main",storage:[{binding:0,readonly:!1},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!0}]},mixWarm:{wgsl:Dx,entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!1},{binding:2,readonly:!0},{binding:3,readonly:!0},{binding:4,readonly:!0},{binding:5,readonly:!0}]},diffuseU:{wgsl:T3,entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!1},{binding:2,readonly:!0}]},diffuseV:{wgsl:P3,entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!1},{binding:2,readonly:!0}]},surfaceEnergy:{wgsl:m3,entry:"main",storage:[{binding:0,readonly:!1},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!0},{binding:4,readonly:!1},{binding:5,readonly:!0},{binding:6,readonly:!0},{binding:7,readonly:!0}]},surfaceDrag:{wgsl:p3,entry:"main",storage:[{binding:0,readonly:!1},{binding:1,readonly:!1},{binding:2,readonly:!0},{binding:3,readonly:!0},{binding:4,readonly:!0}]},mapRefl:{wgsl:Ox,entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!0},{binding:4,readonly:!0},{binding:5,readonly:!0},{binding:6,readonly:!0},{binding:7,readonly:!1}]},groundCover:{wgsl:Nx,entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!1}]},precipGround:{wgsl:Gx,entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!1},{binding:3,readonly:!1},{binding:4,readonly:!0}]},warmSat:{wgsl:Ax,entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!1},{binding:3,readonly:!0}]},warmKessler:{wgsl:Sx,entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!1},{binding:4,readonly:!0}]},packVolume:{wgsl:Cx,entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!0},{binding:4,readonly:!0},{binding:5,readonly:!0},{binding:6,readonly:!1},{binding:7,readonly:!0}]},columnStats:{wgsl:jx,entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!0},{binding:4,readonly:!0},{binding:5,readonly:!0},{binding:6,readonly:!1}]},coldMicro:{wgsl:a3(pt),entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!1},{binding:2,readonly:!1},{binding:3,readonly:!0},{binding:4,readonly:!1},{binding:5,readonly:!1},{binding:6,readonly:!0}]},advectCold:{wgsl:t3(pt),entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!0},{binding:4,readonly:!1},{binding:5,readonly:!0},{binding:6,readonly:!0}]},coarseJacobi:{wgsl:Ux,entry:"main",storage:[{binding:0,readonly:!1},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!0},{binding:4,readonly:!1}]},restrictP:{wgsl:Vx,entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!1}]},prolongAdd:{wgsl:Hx,entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!1}]},airTrace:{wgsl:b3,entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!0},{binding:4,readonly:!0},{binding:5,readonly:!1},{binding:6,readonly:!1},{binding:7,readonly:!0}]},packTrace:{wgsl:M3,entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!1},{binding:3,readonly:!0}]},packEdge:{wgsl:k3,entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!0},{binding:4,readonly:!0},{binding:5,readonly:!0},{binding:6,readonly:!1},{binding:7,readonly:!0}]},residual:{wgsl:Xx,entry:"main",storage:[{binding:0,readonly:!0},{binding:1,readonly:!0},{binding:2,readonly:!0},{binding:3,readonly:!0},{binding:4,readonly:!1}]}};function _3(n,t,e){return!(t==="on"||t==="auto"&&Math.min(n.dx,n.dy)>4e3||e!=null&&e.nest)}function R3(n,t,e){return!(!(e!=null&&e.nest)||t==="on"||t==="auto"&&Math.min(n.dx,n.dy)>4e3)}const ne=class ne{constructor(){P(this,"kind","gpu");P(this,"grid");P(this,"fields");P(this,"time",0);P(this,"stepCount",0);P(this,"clockPaused",!1);P(this,"radiation",{...ic});P(this,"vorticityStrength",0);P(this,"hydrostatic","auto");P(this,"followStorm",!1);P(this,"follower",new Uu);P(this,"single",new Ju);P(this,"stormRoom",null);P(this,"colLift",new Float32Array(0));P(this,"stormLightningMemory",[]);P(this,"lightningActivity",new Float32Array(0));P(this,"frameU",0);P(this,"frameV",0);P(this,"groundEast",0);P(this,"groundNorth",0);P(this,"device",null);P(this,"b",null);P(this,"readback",null);P(this,"bgCache",new Map);P(this,"bufferIds",new WeakMap);P(this,"nextBufferId",0);P(this,"packsOld",!0);P(this,"singlesOld",!1);P(this,"peakWind",25);P(this,"peakClimb",0);P(this,"peakWindFresh",!1);P(this,"balanced",new t0);P(this,"balancedOnGpu",-1);P(this,"slowClock",0);P(this,"maskAge",0);P(this,"kernelsSettled",!1);P(this,"gpuStepped",!1);P(this,"flashRates",null);P(this,"lastFieldSyncMs",0);P(this,"mapCache",null);P(this,"groundCache",null);P(this,"pipe",new Map);P(this,"storLayout",new Map);P(this,"unifLayout",null);P(this,"unifBG",null);P(this,"packUnifBG",null);P(this,"packUnifLayout",null);P(this,"microUnifBG",null);P(this,"surfUnifBG",null);P(this,"traceUnifBG",null);P(this,"traceFlip",!1);P(this,"airCache",null);P(this,"coarseNx",1);P(this,"coarseNy",1);P(this,"lastSurfaceDth",0);P(this,"ready",!1);P(this,"initError",null);P(this,"shaderError",null);P(this,"gaveUp",!1);P(this,"uncapturedErrors",[]);P(this,"shadersReady",Promise.resolve());P(this,"pipelinesBuilt",null);P(this,"readyResolve");P(this,"readyPromise");P(this,"packCache",null);P(this,"packCacheNx",0);P(this,"packCacheNy",0);P(this,"packCacheNz",0);P(this,"statsCache",{cloudMax:0,rainMax:0,cloudMass:0});P(this,"packDirty",!0);P(this,"fullReadback",!1);P(this,"fetcher",null);P(this,"land",null);P(this,"sstC",22);P(this,"upstream",null);P(this,"largeScale",new Zc);P(this,"thermalTick",0);P(this,"edgeLand",new Float32Array(0));P(this,"vortices",[]);P(this,"tables",{lev:new Float32Array(0),rows:new Float32Array(0),sponge0:0});P(this,"lookClock",0);P(this,"pace",new c3);P(this,"nearGround",{theta:new Float32Array(0),qv:new Float32Array(0)});this.grid={nx:8,ny:8,nz:8,zTop:2e3,xExtent:8e3,yExtent:8e3,xyExtent:8e3,dx:1e3,dy:1e3,dz:250,n:512,nu:576,nv:576,nw:576},this.fields=xa(this.grid),this.readyPromise=new Promise(t=>{this.readyResolve=t}),this.init()}get displayGrid(){return this.grid}static async warm(){if(ne.spare)return ne.spare.whenReady();const t=new ne;return ne.spare=t,t.whenReady().then(()=>{if(!t.device){ne.spare===t&&(ne.spare=null);return}t.device.device.lost.then(()=>{ne.spare===t&&(ne.spare=null)}),t.pipelinesBuilt??(t.pipelinesBuilt=t.buildPipelines())}),t.whenReady()}static take(){const t=ne.spare;return ne.spare=null,t??new ne}get available(){return this.ready&&this.device!==null&&!this.shaderError}get failedOnCard(){return this.gaveUp||this.device!==null&&!this.available}get initFailure(){return this.initError??this.shaderError}didGpuStep(){return this.gpuStepped||this.stepCount>0}hasDisplayPack(){return!!this.packCache}validationErrors(){const t=this.uncapturedErrors.slice();return this.shaderError&&t.unshift(this.shaderError),t}async whenReady(){await this.readyPromise}async whenShadersReady(){await this.readyPromise,await this.shadersReady}async init(){let t=null;try{t=await js(Ts.request(),15,"The graphics card's start")}catch(e){this.initError=e instanceof Error?e.message:String(e),this.gaveUp=!0,this.readyResolve();return}if(!t){this.initError="WebGPU not available",this.ready=!1,this.readyResolve();return}this.device=t,this.ready=!0,t.device.addEventListener("uncapturederror",e=>{const a=e.error,o=(a==null?void 0:a.message)??"uncaptured WebGPU error";this.uncapturedErrors.push(o)}),this.readyResolve()}dev(){if(!this.device)throw new Error("WebGPU device not ready");return this.device}n(){return this.grid.n}byteLen(t){return t*4}airRows(t){return t.lv.even?t.nz:ce(t.nx,t.ny,t.nz,t.lv).nz}allocBuffers(t){var k;const e=this.dev(),a=Math.min(e.limits.maxBufferSize,e.limits.maxStorageBufferBindingSize),o=(M,q)=>{const z=this.byteLen(M);return z>a?(this.initError=`${q} buffer ${z} bytes exceeds device limit ${a} bytes — grid too large for WebGPU backend`,null):e.createBuffer(z,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC)},r=ce(t.nx,t.ny,t.nz,t.lv),i=r.nx*r.ny*r.nz,s=t.nx*t.ny,l=t.n>=vi,c=e.createReadbackBuffer(l?4:i*4),h=e.createReadbackBuffer(this.byteLen(s*4)),u=e.createReadbackBuffer(s*4),d=e.createReadbackBuffer(s*4),p=e.createReadbackBuffer(this.byteLen(s*4)),f=e.createReadbackBuffer(this.byteLen(s*2)),y=o(t.n,"theta");if(!y)return null;const x=((k=t.clearAir)==null?void 0:k.block)??0,w=x?Un(t.nx,x)*Un(t.ny,x)*t.nz:4,m=x?Wn(t.nx+1,x)*Wn(t.ny+1,x)*t.nz:4,g=2*t.ny*t.nz+2*t.nx*t.nz,v=Es(t.nx,t.ny),b=Math.floor(t.nx/v)*Math.floor(t.ny/v)*this.airRows(t);return{theta:y,qv:o(t.n,"qv"),qc:o(t.n,"qc"),qr:o(t.n,"qr"),p:o(t.n,"p"),qi:o(t.n,"qi"),qs:o(t.n,"qs"),qg:o(t.n,"qg"),qh:o(t.n,"qh"),ni:o(t.n,"ni"),u:o(t.nu,"u"),v:o(t.nv,"v"),w:o(t.nw,"w"),uBal:o(t.nu,"uBal"),vBal:o(t.nv,"vBal"),uNext:o(t.nu,"uNext"),vNext:o(t.nv,"vNext"),wNext:o(t.nw,"wNext"),div:o(t.n,"div"),pNext:o(t.n,"pNext"),seen:o(w,"seen"),mask:o(w,"mask"),coarseWind:o(m,"coarseWind"),theta0:o(t.nz,"theta0"),qv0:o(t.nz,"qv0"),thetaEnv:o(t.n,"thetaEnv"),qvEnv:o(t.n,"qvEnv"),p0:o(t.nz,"p0"),rho0:o(t.nz,"rho0"),rho0w:o(t.nz+1,"rho0w"),u0:o(t.nz,"u0"),v0:o(t.nz,"v0"),exner:o(t.nz,"exner"),uniforms:e.createBuffer(this.byteLen(me),GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),packUniforms:e.createBuffer(this.byteLen(me),GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),packBuf:o(i,"pack"),colStats:o(s*4,"colStats"),packReadback:c,statsReadback:h,warmPack:o(t.n*4,"warmPack"),warmPackNext:o(t.n*4,"warmPackNext"),coldPack:o(t.n*4,"coldPack"),coldPackNext:o(t.n*4,"coldPackNext"),colThermo:o(t.nz*8,"colThermo"),colWind:o(s*4,"colWind"),groundAir:o(s*2,"groundAir"),groundAirReadback:f,edgeUV:o(7*g,"edgeUV"),vortices:o(C0(t.nz),"vortices"),freshAir:o(8*t.nz,"freshAir"),edgeFlux:o(4*(t.nx+t.ny),"edgeFlux"),land:o(rr*s,"land"),rainAccum:o(s,"rainAccum"),precipRate:o(s,"precipRate"),snowDepth:o(s,"snowDepth"),mapBuf:o(s,"map"),radarAux:o(s+2*t.nz,"radarAux"),mapReadback:u,groundReadback:d,windReadback:p,microUniforms:e.createBuffer(this.byteLen(me),GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),coarseP:o(Math.max(1,Math.ceil(t.nx/2)*Math.ceil(t.ny/2)*t.nz),"coarseP"),coarsePNext:o(Math.max(1,Math.ceil(t.nx/2)*Math.ceil(t.ny/2)*t.nz),"coarsePNext"),coarseRhs:o(Math.max(1,Math.ceil(t.nx/2)*Math.ceil(t.ny/2)*t.nz),"coarseRhs"),resid:o(t.n,"resid"),coarseZero:o(Math.max(1,Math.ceil(t.nx/2)*Math.ceil(t.ny/2)*t.nz),"coarseZero"),surfReadback:e.createReadbackBuffer(this.byteLen(s)),ground:o(s*d3,"ground"),surfUniforms:e.createBuffer(this.byteLen(me),GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),traceA:o(t.n*4,"traceA"),traceB:o(t.n*4,"traceB"),traceANext:o(t.n*4,"traceANext"),traceBNext:o(t.n*4,"traceBNext"),traceUniforms:e.createBuffer(this.byteLen(me),GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),airBuf:o(b*4,"air"),edgeBuf:o(i,"edge"),airReadback:e.createReadbackBuffer(l?4:this.byteLen(b*4)),edgeReadback:e.createReadbackBuffer(l?4:this.byteLen(i))}}destroyBuffers(){var e;const t=a=>{try{a==null||a.destroy()}catch{}};if(this.b){for(const a of Object.values(this.b))t(a);this.b=null}if(this.readback){for(const a of Object.values(this.readback))t(a);this.readback=null}(e=this.fetcher)==null||e.destroy(),this.fetcher=null,this.bgCache.clear()}fetching(){const t=this.dev();return this.fetcher??(this.fetcher=new u3(t.device,e=>t.createReadbackBuffer(e)))}ensureReadback(){if(this.readback)return this.readback;if(!this.b)return null;const t=this.dev(),e=this.grid,a=Math.min(t.limits.maxBufferSize,t.limits.maxStorageBufferBindingSize),o=i=>{const s=this.byteLen(i);return s>a?(this.initError=`Readback buffer ${s} bytes exceeds device limit ${a}`,null):t.createReadbackBuffer(s)},r=o(e.n);return r?(this.readback={theta:r,qv:o(e.n),qc:o(e.n),qr:o(e.n),p:o(e.n),qi:o(e.n),qs:o(e.n),qg:o(e.n),qh:o(e.n),u:o(e.nu),v:o(e.nv),w:o(e.nw),rainAccum:o(e.nx*e.ny),precipRate:o(e.nx*e.ny),snowDepth:o(e.nx*e.ny)},this.readback):null}cachedBG(t,e){let a=t;for(const i of e){let s=this.bufferIds.get(i);s===void 0&&this.bufferIds.set(i,s=this.nextBufferId++),a+=`,${s}`}const o=this.bgCache.get(a);if(o)return o;const r=this.bindGroup(e,this.storLayout.get(t));return this.bgCache.set(a,r),r}trade(t,e){const a=`${e}Next`;[t[e],t[a]]=[t[a],t[e]]}passedOn(t,e){if(e==="packs"?!this.packsOld:!this.singlesOld)return;const a=this.b,o=[a.theta,a.qv,a.qc,a.qr],r=[a.qi,a.qs,a.qg,a.qh],i=e==="packs"?[["packWarm",[...o,a.warmPack]],["packCold",[...r,a.coldPack]]]:[["unpackWarm",[a.warmPack,...o]],["unpackCold",[a.coldPack,...r]]];for(const[s,l]of i)t.setPipeline(this.pipe.get(s)),t.setBindGroup(0,this.unifBG),t.setBindGroup(1,this.cachedBG(s,l)),t.dispatchWorkgroups(...wd(this.grid.n));e==="packs"?this.packsOld=!1:this.singlesOld=!1}uploadColThermo(t,e,a){const o=new Float32Array(e.nz*8),r=z0(t);for(let i=0;i<e.nz;i++){o[i*4]=t.p0[i],o[i*4+1]=Xt(t.p0[i]),o[i*4+2]=t.rho0[i],o[i*4+3]=t.theta0[i];const s=(i+e.nz)*4;o[s]=t.qv0[i],o[s+1]=t.u0[i],o[s+2]=t.v0[i],o[s+3]=r}this.writeBuffer(a.colThermo,o)}uploadEdgeWinds(t){const e=this.grid,a=2*e.nz*(e.nx+e.ny),o=new Float32Array(7*a),r=(i,s,l,c)=>{const h=Tm(s,l,c);o[i]=s==="west"||s==="east"?h.u:h.v,o[a+i]=h.theta;const u=Pt(yt(h.theta,this.fields.p0[c]),this.fields.p0[c])*Math.max(q0(c),h.qc+h.qi>0?1:0);o[2*a+i]=Math.min(u,h.qv),o[3*a+i]=h.qc,o[4*a+i]=h.qr,o[5*a+i]=h.qi,o[6*a+i]=h.qs};for(let i=0;i<e.nz;i++){for(let s=0;s<e.ny;s++){const l=s/Math.max(1,e.ny-1);r(s+e.ny*i,"west",l,i),r(e.ny*e.nz+s+e.ny*i,"east",l,i)}for(let s=0;s<e.nx;s++){const l=s/Math.max(1,e.nx-1);r(2*e.ny*e.nz+s+e.nx*i,"south",l,i),r(2*e.ny*e.nz+e.nx*e.nz+s+e.nx*i,"north",l,i)}}this.writeBuffer(t.edgeUV,o)}writeBuffer(t,e){this.dev().queue.writeBuffer(t,0,e.buffer,e.byteOffset,e.byteLength)}uploadBalancedEnvironment(){this.b&&(this.balanced.refresh(this.grid,this.fields),this.balancedOnGpu!==this.balanced.version&&(this.writeBuffer(this.b.thetaEnv,this.balanced.theta),this.writeBuffer(this.b.qvEnv,this.balanced.qv),this.fields.uBal&&this.fields.vBal&&(this.writeBuffer(this.b.uBal,this.fields.uBal),this.writeBuffer(this.b.vBal,this.fields.vBal)),this.balancedOnGpu=this.balanced.version))}uploadFields(t,e,a){var i;this.packsOld=!0,this.singlesOld=!1,this.writeBuffer(a.theta,t.theta),this.writeBuffer(a.qv,t.qv),this.writeBuffer(a.qc,t.qc),this.writeBuffer(a.qr,t.qr),this.writeBuffer(a.p,t.p),this.writeBuffer(a.qi,t.qi),this.writeBuffer(a.qs,t.qs),this.writeBuffer(a.qg,t.qg),this.writeBuffer(a.qh,t.qh),this.writeBuffer(a.ni,t.ni),this.peakWindFresh=!1,this.writeBuffer(a.u,t.u),this.writeBuffer(a.v,t.v),this.writeBuffer(a.w,t.w),ya(t),this.writeBuffer(a.uBal,t.uBal),this.writeBuffer(a.vBal,t.vBal),this.writeBuffer(a.uNext,t.u),this.writeBuffer(a.vNext,t.v),this.writeBuffer(a.wNext,t.w),this.writeBuffer(a.theta0,t.theta0),this.writeBuffer(a.qv0,t.qv0),this.writeBuffer(a.p0,t.p0),this.writeBuffer(a.rho0,t.rho0),this.writeBuffer(a.rho0w,t.rho0w),this.writeBuffer(a.u0,t.u0),this.writeBuffer(a.v0,t.v0);const o=new Float32Array(e.nz);for(let s=0;s<e.nz;s++)o[s]=Xt(t.p0[s]);this.writeBuffer(a.exner,o),this.uploadTables(e,t,a),this.maskAge=0,this.uploadColThermo(t,e,a),this.uploadEdgeWinds(a);const r=Po(e.nx,e.ny,Gt().marine,(i=this.land)==null?void 0:i.water);this.writeBuffer(a.land,qf(e,r,this.land)),this.writeBuffer(a.rainAccum,t.rainAccum),this.writeBuffer(a.precipRate,t.precipRate),this.writeBuffer(a.snowDepth,t.snowDepth)}setPackUniforms(t){const e=ce(t.nx,t.ny,t.nz,t.lv),a=new Float32Array(me);a[0]=t.nx,a[1]=t.ny,a[2]=t.nz,a[3]=e.nx,a[4]=e.ny,a[5]=e.nz,a[6]=e.sx,a[7]=e.sy,a[8]=e.sz,a.set(this.tables.rows,16),this.dev().queue.writeBuffer(this.b.packUniforms,0,a.buffer,a.byteOffset,a.byteLength)}setUniforms(t,e){var y;const a=ct(),o=Gt(),r=o.enabled!==!1&&Number.isFinite(o.latitudeDeg)?o.latitudeDeg:this.radiation.latitudeDeg,i=oi(r,a.coriolisScale),s=new Float32Array(Rs);s[0]=t.nx,s[1]=t.ny,s[2]=t.nz,s[3]=t.dx,s[4]=t.dy,s[5]=t.dz,s[6]=1/t.dx,s[7]=1/t.dy,s[8]=1/t.dz,s[9]=e,s[10]=1/Math.max(1e-6,e),s[11]=q3*a.buoyancyScale,s[12]=t.nx+1,s[13]=t.ny+1,s[14]=t.nz+1,s[15]=t.nx*t.ny,s[16]=Math.cos(i*e),s[17]=-Math.sin(i*e),s[18]=zt().enableSponge?a.spongeStrength:0,s[19]=Math.max(.05,Math.min(.6,a.qvFloorFrac));const l=Math.max(2,a.profileNudgeTau)*3600;s[20]=1-Math.exp(-e/l),s[21]=this.getSolarStatus().sunFrac;const c=Math.max(.05,a.viscosityScale),h=(Ya*Math.cbrt(t.dx*t.dy*t.dz))**2,u=h*Math.max(.05,a.horizMixing)*c,d=Zr*Math.min(t.dx,t.dy)**2/Math.max(e,.001);s[22]=Math.min(d,u*.02),s[23]=Math.min(2,Math.max(1,Math.floor(Math.min(t.nx,t.ny)/32))),s[24]=Math.min(t.nz-1,Math.ceil(t.lv.faceOf(3500))),s[25]=zt().enableColdPool?a.coldPoolStrength:0,s[26]=u,s[27]=h*Math.max(.05,a.vertMixing)*c,this.coarseNx=Math.max(1,Math.ceil(t.nx/2)),this.coarseNy=Math.max(1,Math.ceil(t.ny/2)),s[28]=this.coarseNx,s[29]=this.coarseNy,s[30]=t.dx*2,s[31]=t.dy*2;const p=Math.max(.2,a.microphysicsPace);s[32]=.001*a.autocRate*p,s[33]=5e-4*a.qcrit,s[34]=M0*a.accrRate*p,s[35]=a.evapRain*p,s[36]=a.rainFallPhys,s[37]=((y=this.upstream)==null?void 0:y.thermalSwing)??0;const f=zt();s[38]=f.enableIceNucleation?a.iceNucleation:0,s[39]=a.iceAutoconvRate,s[40]=a.iceAutoconvThresh,s[41]=f.enableRiming?a.rimingRate:0,s[42]=a.snowToGraupelRate,s[43]=a.snowToGraupelThresh,s[44]=f.enableHailProcess?a.hailGrowth:0,s[45]=f.enableMelting?a.meltingRate:0,s[46]=t.wrap?1:0,s[47]=zu(t,this.hydrostatic==="on"),s[48]=t.lv.even?1:0,s[49]=this.tables.sponge0,s[50]=t.zTop,s.set(Ef(t,e),51),s.set(kf(e),60),this.stormRoom&&s.set([this.stormRoom.x,this.stormRoom.y,this.stormRoom.room],68),this.dev().queue.writeBuffer(this.b.uniforms,0,s.buffer,s.byteOffset,s.byteLength),this.dev().queue.writeBuffer(this.b.microUniforms,0,s.buffer,s.byteOffset,s.byteLength)}uploadTables(t,e,a){let o=0;for(;o<t.nz-1&&t.lv.underLid(o)<0;)o++;this.tables={lev:Ku(t),rows:bx(t),sponge0:o};const r=vx(t,e.rho0,e.rho0w),i=new Float32Array(2*r.length);i.set(this.tables.lev),i.set(r,r.length);for(const s of[a.uniforms,a.microUniforms])this.dev().queue.writeBuffer(s,4*Rs,i.buffer,i.byteOffset,i.byteLength)}setMicroDt(t){const e=new Float32Array(2);e[0]=t,e[1]=1/Math.max(1e-6,t),this.dev().queue.writeBuffer(this.b.microUniforms,36,e.buffer,e.byteOffset,e.byteLength)}async buildPipelines(){const t=this.dev(),e=[];this.unifLayout=t.device.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform"}}]}),this.packUnifLayout=this.unifLayout;for(const[a,o]of Object.entries(E3)){const r=o.storage.map((u,d)=>({binding:d,visibility:GPUShaderStage.COMPUTE,buffer:{type:u.readonly?"read-only-storage":"storage"}})),i=t.device.createBindGroupLayout({entries:r});this.storLayout.set(a,i);const l=a==="packVolume"?this.packUnifLayout:this.unifLayout,c=t.device.createPipelineLayout({bindGroupLayouts:[l,i]}),h=t.device.createShaderModule({code:o.wgsl});e.push(t.device.createComputePipelineAsync({layout:c,compute:{module:h,entryPoint:o.entry}}).then(u=>(this.pipe.set(a,u),null),async u=>{const p=(await h.getCompilationInfo()).messages.find(f=>f.type==="error");return`${a}: ${(p==null?void 0:p.message)??(u instanceof Error?u.message:String(u))}`}))}try{return(await js(Promise.all(e),60,"Building the physics programs",()=>this.pipe.size)).find(o=>o!==null)??null}catch(a){return a instanceof Error?a.message:String(a)}}bindGroup(t,e){const a=this.dev(),o=t.map((r,i)=>({binding:i,resource:{buffer:r}}));return a.device.createBindGroup({layout:e,entries:o})}rebuild(t,e,a){this.destroyBuffers(),this.grid=t,this.fields=xa(t),this.time=0,this.stepCount=0,this.slowClock=0,this.gpuStepped=!1,this.flashRates=null,this.peakWind=25,this.startFields(e,a),this.meetLargeScale(a),Ia(a.boundaries??Ba(e),t.lv,e),this.installLand(a),this.startUpstream(),this.groundEast=0,this.groundNorth=0,this.followStorm&&this.enterFrame();const o=this.allocBuffers(t);if(!o){this.ready=!1;return}this.b=o,this.balancedOnGpu=-1,this.uploadFields(this.fields,t,this.b),this.uploadBalancedEnvironment(),this.uncapturedErrors=[],this.pipelinesBuilt??(this.pipelinesBuilt=this.buildPipelines()),this.shadersReady=this.pipelinesBuilt.then(i=>{i&&(this.shaderError=i,this.initError=`WebGPU shader error: ${i}`,this.ready=!1)});const r=this.dev();this.unifBG=r.device.createBindGroup({layout:this.unifLayout,entries:[{binding:0,resource:{buffer:o.uniforms,offset:0,size:this.byteLen(me)}}]}),this.packUnifBG=r.device.createBindGroup({layout:this.packUnifLayout,entries:[{binding:0,resource:{buffer:o.packUniforms,offset:0,size:this.byteLen(me)}}]}),this.microUnifBG=r.device.createBindGroup({layout:this.unifLayout,entries:[{binding:0,resource:{buffer:o.microUniforms,offset:0,size:this.byteLen(me)}}]}),this.surfUnifBG=r.device.createBindGroup({layout:this.unifLayout,entries:[{binding:0,resource:{buffer:o.surfUniforms,offset:0,size:this.byteLen(me)}}]}),this.traceUnifBG=r.device.createBindGroup({layout:this.unifLayout,entries:[{binding:0,resource:{buffer:o.traceUniforms,offset:0,size:this.byteLen(me)}}]}),this.traceFlip=!1,this.airCache=null,this.packDirty=!0,this.packCache=null,this.mapCache=null,this.groundCache=null,this.ready=!0}reset(t,e){this.time=0,this.stepCount=0,this.groundEast=0,this.groundNorth=0,this.slowClock=0,this.restartGround(),this.startFields(t,e),this.meetLargeScale(e),Ia(e.boundaries??Ba(t),this.grid.lv,t),this.installLand(e),this.startUpstream(),this.followStorm&&this.enterFrame(),this.b&&(this.uploadFields(this.fields,this.grid,this.b),this.uploadBalancedEnvironment(),this.clearTrace(),this.gpuStepped=!1,this.flashRates=null,this.packDirty=!0)}startFields(t,e){const a=this.grid,o=e.surface;pl(ql(o),kl(o));const r=xo(t,0);Kl(a.nx*a.dx,a.ny*a.dy,r.T,r.p,Math.max(a.dx,a.dy)),Ki(a,t,this.fields,ka(e)?{...e,bubbleStrength:0}:e)}installLand(t){var a;const e=t.surface;this.land=e?Al(e,this.grid):null,this.sstC=(e==null?void 0:e.sstC)??22,ka(t)&&wa(this.grid,this.fields,t,ir(this.grid,t,(a=this.land)==null?void 0:a.height)),this.fillHills()}fillHills(){var e;const t=((e=this.land)==null?void 0:e.openK)??null;qa(this.grid,this.fields,t),Fo(this.grid,this.fields,t)}clearTrace(){const{b:t}=this;if(!t)return;const e=this.dev().device.createCommandEncoder();for(const a of[t.traceA,t.traceB,t.traceANext,t.traceBNext])e.clearBuffer(a);this.dev().queue.submit([e.finish()])}setTraceUniforms(t,e,a=!1,o=!1){var s;const r=ce(t.nx,t.ny,t.nz,t.lv),i=new Float32Array(20+8*re);i.set([t.nx,t.ny,t.nz,e,t.dx,t.dy,t.dz,Es(t.nx,t.ny),a?1:0,o?1:0,x3,w3,r.nx,r.ny,r.nz,v3(this.time),t.wrap?1:0,this.airRows(t),t.lv.even?1:0,((s=t.clearAir)==null?void 0:s.block)??0]),i.set(this.tables.lev,20),i.set(this.tables.rows,20+4*re),this.writeBuffer(this.b.traceUniforms,i)}traceAir(t,e){const a=this.b,o=this.grid,r=this.dev();for(const i of g3(t,e)){this.setTraceUniforms(o,i.dt,i.resetA,i.resetB);const s=r.device.createCommandEncoder(),l=s.beginComputePass();l.setPipeline(this.pipe.get("airTrace")),l.setBindGroup(0,this.traceUnifBG),l.setBindGroup(1,this.traceFlip?this.cachedBG("airTrace",[a.u,a.v,a.w,a.traceANext,a.traceBNext,a.traceA,a.traceB,a.mask]):this.cachedBG("airTrace",[a.u,a.v,a.w,a.traceA,a.traceB,a.traceANext,a.traceBNext,a.mask])),l.dispatchWorkgroups(Math.ceil(o.nx/8),Math.ceil(o.ny/8),Math.ceil(o.nz/4)),l.end(),r.queue.submit([s.finish()]),this.traceFlip=!this.traceFlip}}packAir(){return this.airCache}startUpstream(){var t;en(0,0),this.upstream=new Ru(this.grid,this.fields),this.thermalTick=0,this.edgeLand=Po(this.grid.nx,this.grid.ny,Gt().marine,(t=this.land)==null?void 0:t.water)}setBoundarySoundings(t){Ia(t,this.grid.lv,t.west,this.upstream),this.b&&(this.uploadColThermo(this.fields,this.grid,this.b),this.uploadEdgeWinds(this.b))}async prepareCpuEdit(){this.gpuStepped&&await this.readbackFields()}setSynoptic(t){const e=Gt();$i(t),F0(this.grid,this.fields,e,Gt()),this.b&&(this.uploadFields(this.fields,this.grid,this.b),this.uploadBalancedEnvironment(),this.gpuStepped=!1,this.flashRates=null,this.packDirty=!0)}setFollowStorm(t){t!==this.followStorm&&(t?(this.enterFrame(),this.followStorm=!0):(this.applyFrameToWinds(!1),this.frameU=0,this.frameV=0,this.followStorm=!1),this.b&&(this.uploadFields(this.fields,this.grid,this.b),this.gpuStepped=!1,this.flashRates=null,this.packDirty=!0))}enterFrame(){const t=Nu(this.fields.u0,this.fields.v0,this.grid.lv);this.frameU=t.u,this.frameV=t.v,this.follower.reset(t),this.applyFrameToWinds(!0)}moveFrame(t,e){if(t===0&&e===0)return;this.frameU+=t,this.frameV+=e,this.shiftWinds(-t,-e),en(-this.frameU,-this.frameV);const a=this.b;if(!a)return;const o=this.grid,r=this.dev(),i=new Float32Array(me);i[0]=o.nx,i[1]=o.ny,i[2]=o.nz,i[16]=t,i[17]=e,this.writeBuffer(a.surfUniforms,i);const s=r.device.createCommandEncoder(),l=s.beginComputePass();l.setPipeline(this.pipe.get("shiftFrame")),l.setBindGroup(0,this.surfUnifBG),l.setBindGroup(1,this.cachedBG("shiftFrame",[a.u,a.v,a.uBal,a.vBal])),l.dispatchWorkgroups(Math.ceil((o.nx+1)/Ve),Math.ceil((o.ny+1)/He),o.nz),l.end(),r.queue.submit([s.finish()]),this.writeBuffer(a.u0,this.fields.u0),this.writeBuffer(a.v0,this.fields.v0),this.uploadColThermo(this.fields,o,a),this.uploadEdgeWinds(a),this.peakWindFresh=!1}setVortices(t){this.vortices=t}frameVelocity(){return this.followStorm?{u:this.frameU,v:this.frameV}:{u:0,v:0}}getFollowStorm(){return this.followStorm}frameOffset(){return{east:this.groundEast,north:this.groundNorth}}applyFrameToWinds(t){const e=t?-1:1,a=e*this.frameU,o=e*this.frameV;a===0&&o===0||(this.shiftWinds(a,o),en(t?-this.frameU:0,t?-this.frameV:0))}shiftWinds(t,e){const a=this.fields;for(let o=0;o<this.grid.nz;o++)a.u0[o]+=t,a.v0[o]+=e;for(let o=0;o<a.u.length;o++)a.u[o]+=t;for(let o=0;o<a.v.length;o++)a.v[o]+=e;nc(a,t,e)}setRadiation(t){this.radiation={...this.radiation,...t},this.radiation.month<1&&(this.radiation.month=1),this.radiation.month>12&&(this.radiation.month=12),this.radiation.latitudeDeg=Math.max(-90,Math.min(90,this.radiation.latitudeDeg)),this.radiation.solarHour=(this.radiation.solarHour%24+24)%24}setSolarHour(t){const e=(t%24+24)%24,a=Math.abs(e-this.radiation.solarHour);Math.min(a,24-a)>.5&&this.restartGround(),this.radiation.solarHour=e}restartGround(){if(!this.b)return;const t=this.grid;this.writeBuffer(this.b.ground,new Float32Array(t.nx*t.ny*$e))}readGround(){return this.readFloats(this.b.ground,this.byteLen(this.grid.nx*this.grid.ny*$e))}readDetail(){return this.readFloats(this.b.mask,this.b.mask.size)}async readFloats(t,e){const a=this.dev(),o=a.createReadbackBuffer(e),r=a.device.createCommandEncoder();r.copyBufferToBuffer(t,0,o,0,e),a.queue.submit([r.finish()]),await o.mapAsync(GPUMapMode.READ);const i=new Float32Array(o.getMappedRange()).slice();return o.unmap(),o.destroy(),i}getSolarStatus(){return cc(this.radiation)}async settleKernels(){var h;const t=this.b,e=this.grid,a=this.dev(),o=this.byteLen(e.n*4),r=a.createBuffer(3*o,GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ),i=new Float32Array(e.n*4);for(let u=0;u<i.length;u+=4)i[u]=220,i[u+2]=.001;const s=new Float32Array(e.n*4).fill(-1);this.setUniforms(e,1),this.packsOld=!0;const l=performance.now();let c=!1;for(;performance.now()-l<3e4;){this.writeBuffer(t.warmPack,i),this.writeBuffer(t.coldPack,new Float32Array(e.n*4)),this.writeBuffer(t.warmPackNext,s),this.writeBuffer(t.coldPackNext,s);const u=a.device.createCommandEncoder(),d=u.beginComputePass(),p=(m,g,v)=>{d.setPipeline(this.pipe.get(m)),d.setBindGroup(0,this.unifBG),d.setBindGroup(1,this.cachedBG(m,v)),d.dispatchWorkgroups(Math.ceil(e.nx/Ve),Math.ceil(e.ny/He),g)};p("advectScalars",e.nz,[t.u,t.v,t.w,t.warmPack,t.warmPackNext,t.colThermo,t.land]),p("advectCold",e.nz,[t.u,t.v,t.w,t.coldPack,t.coldPackNext,t.colThermo,t.land]),p("coldMicro",1,[t.colThermo,t.warmPack,t.coldPack,t.w,t.rainAccum,t.snowDepth,t.land]),d.end(),u.copyBufferToBuffer(t.warmPackNext,0,r,0,o),u.copyBufferToBuffer(t.coldPackNext,0,r,o,o),u.copyBufferToBuffer(t.warmPack,0,r,2*o,o),a.queue.submit([u.finish()]),await r.mapAsync(GPUMapMode.READ);const f=new Float32Array(r.getMappedRange());let y=!0;const x=(h=this.land)==null?void 0:h.openK,w=e.nx*e.ny;for(let m=0;y&&m<i.length;m+=4)x&&m/4<w*x[m/4%w]||(y=f[m]>0&&f[i.length+m]>=0&&f[2*i.length+m+2]===0);if(r.unmap(),c=y,y)break;await new Promise(m=>setTimeout(m,200))}c||console.warn("Stormforge: the graphics driver did not run the transport kernels correctly"),r.destroy(),this.writeBuffer(t.rainAccum,this.fields.rainAccum),this.writeBuffer(t.snowDepth,this.fields.snowDepth),this.kernelsSettled=!0}async step(t,e){var X,$,it,Mt;if(await this.whenShadersReady(),!this.available||!this.b||!this.pipe.size||t<=0)return;this.kernelsSettled||await this.settleKernels();const a=this.grid,o=this.b,r=this.dev(),i=ct(),s=zt(),l=this.hydrostatic==="on"||this.hydrostatic==="auto"&&Math.min(a.dx,a.dy)>4e3;this.uploadBalancedEnvironment(),this.peakWindFresh||await this.reduceWinds(),this.stormRoom=null,this.single.works(a,l)&&(this.single.due(this.time)&&this.single.look(this.time,a,et=>this.colLift[et],this.frameOffset()),this.stormRoom=this.single.room(this.time,a,this.frameOffset()));const c=.5*Math.max(.5,Math.min(1.5,i.cflSafety)),h=l?Math.min(a.dx,a.dy):Math.min(a.dx,a.dy,a.dz),u=Math.min(120,Math.max(this.peakWind,1)),d=Math.max(.001,Math.min(c*h/u,a.lv.even?1/0:c/Math.max(1e-6,this.peakClimb)));let p=Math.max(1,Math.ceil(t/d));p>400&&(p=400);const f=Math.min(d,t/p),y=8,x=a.nx>=8&&a.ny>=8,w=Dc(a.lv.plan),m=x?w:3*w,g=m,v=12,b=l?null:T0(a,this.fields,this.vortices);b&&this.writeBuffer(o.vortices,b),this.setUniforms(a,f);let k=r.device.createCommandEncoder(),M=k.beginComputePass(),q=!0;const z=a.n>=vi;let A=!1;z&&this.pace.begin();const C=async()=>{A&&(A=!1,S(),await this.pace.handedOver(r.queue),T())},S=()=>{q&&(M.end(),r.queue.submit([k.finish()]),q=!1)},T=()=>{k=r.device.createCommandEncoder(),M=k.beginComputePass(),q=!0},j=(et,lt,xt,St,Ct,It=this.unifBG)=>{const ft=this.pipe.get(et);if(M.setPipeline(ft),M.setBindGroup(0,It),M.setBindGroup(1,this.cachedBG(et,Ct)),z&&this.pace.add(lt*xt*(St===1&&xt>1?a.nz:St))&&(A=!0),et==="copy"){M.dispatchWorkgroups(...wd(lt));return}const pe=et==="packVolume"?4:Ve,V=et==="packVolume"?4:He,at=et==="packVolume"?4:1;M.dispatchWorkgroups(Math.max(1,Math.ceil(lt/pe)),Math.max(1,Math.ceil(xt/V)),Math.max(1,Math.ceil(St/at)))},E=(et,lt,xt)=>{j("copy",xt,1,1,[et,lt])},F=!!((X=this.land)!=null&&X.height),_=()=>j("terrainWind",a.nx+1,a.ny+1,1,[o.u,o.v,o.land]),B=()=>{F&&(_(),j("terrainAir",a.nx,a.ny,1,[o.u,o.v,o.w,o.warmPack,o.coldPack,o.colThermo,o.land]))},R=!a.lv.even,L=R?1:a.nz,O=async et=>{for(let lt=0;lt<et;lt++)A&&await C(),j(R?"columnPressure":"jacobi",a.nx,a.ny,L,[o.p,o.div,o.rho0,o.rho0w,o.pNext]),this.trade(o,"p")},N=async et=>{for(let lt=0;lt<et;lt++)A&&await C(),j(R?"coarseColumnPressure":"coarseJacobi",this.coarseNx,this.coarseNy,L,[o.coarseP,o.coarseRhs,o.rho0,o.rho0w,o.coarsePNext]),this.trade(o,"coarseP")},U=a.clearAir;this.passedOn(M,"packs"),this.singlesOld=!0;for(let et=0;et<p;et++){if(U&&this.maskAge++%U.every===0){const It=Un(a.nx,U.block),ft=Un(a.ny,U.block);j("seekDetail",2*It,2*ft,1,[o.warmPack,o.coldPack,o.w,o.seen,o.land]),j("spreadDetail",It,ft,a.nz,[o.seen,o.mask])}!l&&s.enableBuoyancy&&j("buoyancy",a.nx,a.ny,1,[o.warmPack,o.thetaEnv,o.qvEnv,o.w,o.coldPack,o.land]),j("coriolis",Math.max(a.nx+1,a.nx),Math.max(a.ny+1,a.ny),a.nz,[o.u,o.v,o.uBal,o.vBal,o.uNext,o.vNext,o.land]),b?(E(o.uNext,o.u,a.nu),E(o.vNext,o.v,a.nv),j("vortexForce",a.nx+1,a.ny+1,a.nz,[o.uNext,o.vNext,o.vortices,o.u,o.v])):(this.trade(o,"u"),this.trade(o,"v"));for(const[It,ft,pe,V,at]of[["U",a.nx+1,a.ny,a.nz,o.uNext],["V",a.nx,a.ny+1,a.nz,o.vNext],["W",a.nx,a.ny,a.nz+1,o.wNext]]){if(U){const wt=`anchor${It}`;j(wt,Wn(ft,U.block),Wn(pe,U.block),a.nz,[o.u,o.v,o.w,o.coarseWind,o.mask])}A&&await C();const vt=`advect${It}`;j(vt,ft,pe,V,[o.u,o.v,o.w,at,o.mask,o.coarseWind,o.land])}this.trade(o,"u"),this.trade(o,"v"),this.trade(o,"w"),A&&await C();const lt=2*(a.nx+a.ny),xt=()=>{a.wrap&&j("joinEdges",Math.max(a.nx,a.ny),a.nz,1,[o.u,o.v])};a.wrap?xt():(j("openEdges",lt,1,1,[o.u,o.v,o.edgeUV,o.rho0,o.edgeFlux,o.land]),j("balanceEdges",lt,1,1,[o.u,o.v,o.edgeUV,o.rho0,o.edgeFlux,o.land])),F&&(_(),j("terrainLift",a.nx,a.ny,1,[o.u,o.v,o.w,o.land])),l||(j("fillDiv",a.nx,a.ny,a.nz,[o.u,o.v,o.w,o.rho0,o.rho0w,o.div,o.land]),await O(m),x&&(j("residual",a.nx,a.ny,a.nz,[o.p,o.div,o.rho0,o.rho0w,o.resid]),j("restrictP",this.coarseNx,this.coarseNy,a.nz,[o.resid,o.coarseRhs]),E(o.coarseZero,o.coarseP,this.coarseNx*this.coarseNy*a.nz),await N(v),j("prolongAdd",a.nx,a.ny,a.nz,[o.coarseP,o.p])),await O(g),A&&await C(),j("correctVel",a.nx,a.ny,a.nz,[o.p,o.rho0,o.u,o.v,o.w,o.land]),xt()),j("lids",a.nx,a.ny,1,[o.w,o.land]);const St=()=>{F&&(j("terrainSlope",a.nx+1,a.ny+1,1,[o.u,o.v,o.warmPack,o.colThermo,o.land]),xt(),B())};St(),A&&await C(),j("advectScalars",a.nx,a.ny,a.nz,[o.u,o.v,o.w,o.warmPack,o.warmPackNext,o.colThermo,o.land]),this.trade(o,"warmPack"),A&&await C(),j("advectCold",a.nx,a.ny,a.nz,[o.u,o.v,o.w,o.coldPack,o.coldPackNext,o.colThermo,o.land]),this.trade(o,"coldPack"),a.wrap||j("inflowAir",lt,1,1,[o.u,o.v,o.warmPack,o.edgeUV,o.coldPack]);let Ct=f;for(;Ct>1e-6;){const It=Ct>y?y:Ct,ft=It+1e-6<f;ft&&(S(),this.setUniforms(a,It),T()),j("warmSat",a.nx,a.ny,1,[o.p0,o.exner,o.warmPack,o.land]),A&&await C(),s.enableWarmRain&&j("warmKessler",a.nx,a.ny,1,[o.p0,o.exner,o.rho0,o.warmPack,o.land]),A&&await C(),s.enableColdMicro&&j("coldMicro",a.nx,a.ny,1,[o.colThermo,o.warmPack,o.coldPack,o.w,o.rainAccum,o.snowDepth,o.land]),ft&&(S(),this.setUniforms(a,f),T()),Ct-=It}A&&await C(),(s.enableSponge||this.stormRoom)&&j("sponge",a.nx,a.ny,a.nz,[o.u,o.v,o.w,o.warmPack,o.colThermo,o.u0,o.v0]),A&&await C(),j("moisture",a.nx,a.ny,a.nz,[o.warmPack,o.coldPack,o.colThermo]),s.enableProfileNudge&&j("profileRestore",a.nx,a.ny,a.nz,[o.warmPack,o.coldPack,o.w,o.colThermo]),St(),A&&await C(),l||(j("mixWarm",a.nx,a.ny,a.nz,[o.warmPack,o.warmPackNext,o.u,o.v,o.w,o.land]),this.trade(o,"warmPack"),A&&await C(),j("diffuseU",a.nx+1,a.ny,a.nz,[o.u,o.uNext,o.land]),j("diffuseV",a.nx,a.ny+1,a.nz,[o.v,o.vNext,o.land]),this.trade(o,"u"),this.trade(o,"v"),xt()),A&&await C(),B(),j("lids",a.nx,a.ny,1,[o.w,o.land]),s.enableWarmRain&&j("precipGround",a.nx,a.ny,1,[o.warmPack,o.rho0,o.rainAccum,o.precipRate,o.land])}this.slowClock+=f*p;const I=120/(this.clockPaused?1:Math.min(4,Math.max(1,this.radiation.diurnalSpeed)));if(s.enableRadiation&&this.slowClock>=I){const et=this.slowClock;this.slowClock=0,($=this.upstream)==null||$.step(et,{landMask:this.edgeLand,radiation:this.radiation,sunHeld:this.clockPaused,...this.land&&{height:this.land.height,openK:this.land.openK,soil:this.land.soil,veg:this.land.veg,kind:this.land.kind,waterTemp:this.land.temp}},s.enableProfileNudge),a.wrap?this.writeBuffer(o.freshAir,Zu(a,this.fields,((it=this.upstream)==null?void 0:it.mean)??null,et)):this.uploadEdgeWinds(o),S(),this.setUniforms(a,f),this.writeBuffer(o.surfUniforms,f3(a,nr(this.radiation,this.clockPaused),et,Math.max(0,i.clearSkyCooling),this.frameU,this.frameV,this.thermalTick++,this.tables.lev,!!((Mt=this.land)!=null&&Mt.height))),T(),j("surfaceEnergy",a.nx,a.ny,1,[o.warmPack,o.coldPack,o.colThermo,o.land,o.ground,o.u,o.v,o.rainAccum],this.surfUnifBG),j("surfaceDrag",a.nx+1,a.ny+1,1,[o.u,o.v,o.ground,o.colThermo,o.land],this.surfUnifBG),a.wrap&&s.enableProfileNudge&&j("freshAir",a.nx+1,a.ny+1,a.nz,[o.warmPack,o.coldPack,o.w,o.u,o.v,o.freshAir,o.land]),a.wrap&&j("joinEdges",Math.max(a.nx,a.ny),a.nz,1,[o.u,o.v]),B()}S(),this.traceAir(this.time,f*p),s.enableSynoptic&&this.balanced.prepare(a,this.fields,f*p);const D=f*p;this.lookClock+=D;const G=s.enableSynoptic&&this.lookClock>=Jl&&Hi(),J=this.reduceWinds(G);this.time+=D,this.stepCount+=p,this.clockPaused||(this.radiation.solarHour=hc(this.radiation.solarHour,D,this.radiation.diurnalSpeed)),this.followStorm&&(this.groundEast+=this.frameU*D,this.groundNorth+=this.frameV*D),this.packDirty=!0,this.gpuStepped=!0;const Y=this.followStorm&&this.follower.due(this.time),W=Y?void 0:e;if(z||W==null||W(),await J,Y){const et=this.colLift,lt=this.follower.steer(this.time,a,xt=>et[xt],this.frameVelocity(),this.frameOffset());this.moveFrame(lt.u,lt.v),this.packDirty=!0,this.gpuStepped=!0}if(s.enableSynoptic){const et=zo();Xl(D),G&&(Yl({nx:a.nx,ny:a.ny,...this.nearGround},this.lookClock),this.lookClock=0),zo()!==et&&this.uploadEdgeWinds(o)}this.followLargeScale(),z&&(W==null||W()),this.fullReadback&&await this.readbackFields()}followLargeScale(){Xc(this.time);const t=this.fields,e=this.grid,a=this.b;!this.largeScale.follow(e,t)||!a||(this.writeBuffer(a.theta0,t.theta0),this.writeBuffer(a.qv0,t.qv0),this.writeBuffer(a.u0,t.u0),this.writeBuffer(a.v0,t.v0),this.writeBuffer(a.uBal,t.uBal),this.writeBuffer(a.vBal,t.vBal),this.uploadColThermo(t,e,a),this.uploadEdgeWinds(a))}meetLargeScale(t){t.largeScale&&!this.grid.wrap?xr(t.largeScale,!0):Hc(),this.largeScale.begin(this.grid,this.fields)}async reduceWinds(t=!1){if(!this.b)return;const e=this.grid,a=this.b,o=this.dev();this.setUniforms(e,1);const r=o.device.createCommandEncoder(),i=r.beginComputePass();if(i.setPipeline(this.pipe.get("windReduce")),i.setBindGroup(0,this.unifBG),i.setBindGroup(1,this.cachedBG("windReduce",[a.u,a.v,a.w,a.colWind])),i.dispatchWorkgroups(Math.max(1,Math.ceil(e.nx/Ve)),Math.max(1,Math.ceil(e.ny/He)),1),t&&(this.passedOn(i,"packs"),i.setPipeline(this.pipe.get("groundAir")),i.setBindGroup(0,this.unifBG),i.setBindGroup(1,this.cachedBG("groundAir",[a.warmPack,a.land,a.groundAir])),i.dispatchWorkgroups(Math.ceil(e.nx/Ve),Math.ceil(e.ny/He),1)),i.end(),r.copyBufferToBuffer(a.colWind,0,a.windReadback,0,this.byteLen(e.nx*e.ny*4)),t&&r.copyBufferToBuffer(a.groundAir,0,a.groundAirReadback,0,this.byteLen(e.nx*e.ny*2)),o.queue.submit([r.finish()]),await Promise.all([a.windReadback.mapAsync(GPUMapMode.READ),t?a.groundAirReadback.mapAsync(GPUMapMode.READ):null]),t){const d=new Float32Array(a.groundAirReadback.getMappedRange()),p=e.nx*e.ny;this.nearGround.theta.length!==p&&(this.nearGround={theta:new Float32Array(p),qv:new Float32Array(p)});for(let f=0;f<p;f++)this.nearGround.theta[f]=d[2*f],this.nearGround.qv[f]=d[2*f+1];a.groundAirReadback.unmap()}const s=new Float32Array(a.windReadback.getMappedRange());let l=1,c=0;const h=e.lv.even,u=e.nx*e.ny;this.colLift.length!==u&&(this.colLift=new Float32Array(u));for(let d=0;d<u;d++){const p=d*4;this.colLift[d]=s[p+3],l=Math.max(l,s[p],s[p+1],h?s[p+2]:0),h||(c=Math.max(c,s[p+2]))}a.windReadback.unmap(),this.peakWind=l,this.peakClimb=c,this.peakWindFresh=!0}async syncDisplay(){if(await this.whenShadersReady(),!this.available||!this.b||!this.packDirty&&this.packCache)return;const t=this.grid,e=this.b,a=this.dev(),o=ce(t.nx,t.ny,t.nz,t.lv);this.setPackUniforms(t),this.setUniforms(t,1);let r=a.device.createCommandEncoder(),i=r.beginComputePass();const s=t.n>=vi,l=()=>{s&&(i.end(),a.queue.submit([r.finish()]),r=a.device.createCommandEncoder(),i=r.beginComputePass())};this.passedOn(i,"singles"),l(),this.passedOn(i,"packs");const c=this.pipe.get("packVolume");i.setPipeline(c),i.setBindGroup(0,this.packUnifBG),i.setBindGroup(1,this.cachedBG("packVolume",[e.qc,e.qr,e.qi,e.qs,e.qg,e.qh,e.packBuf,e.land]));const h=o.nx*o.ny*o.nz;i.dispatchWorkgroups(Math.max(1,Math.ceil(h/Bs)),1,1),l(),this.setTraceUniforms(t,0);const u=(R,L,O,N,U)=>{i.setPipeline(this.pipe.get(R)),i.setBindGroup(0,L),i.setBindGroup(1,this.cachedBG(R,N)),i.dispatchWorkgroups(Math.max(1,Math.ceil(U/Bs)),1,1)},d=Es(t.nx,t.ny),p=Math.floor(t.nx/d),f=Math.floor(t.ny/d),y=this.airRows(t),x=p*f*y;u("packTrace",this.traceUnifBG,`packTrace:${this.traceFlip}`,this.traceFlip?[e.traceANext,e.traceBNext,e.airBuf,e.land]:[e.traceA,e.traceB,e.airBuf,e.land],x),l(),u("packEdge",this.traceUnifBG,"packEdge",[e.warmPack,e.coldPack,e.colThermo,e.u,e.v,e.w,e.edgeBuf,e.land],h),l();const w=this.pipe.get("columnStats");i.setPipeline(w),i.setBindGroup(0,this.unifBG),i.setBindGroup(1,this.cachedBG("columnStats",[e.qc,e.qr,e.qi,e.qs,e.qg,e.qh,e.colStats])),i.dispatchWorkgroups(Math.max(1,Math.ceil(t.nx/Ve)),Math.max(1,Math.ceil(t.ny/He)),1),i.setPipeline(this.pipe.get("groundCover")),i.setBindGroup(1,this.cachedBG("groundCover",[e.rainAccum,e.snowDepth,e.mapBuf])),i.dispatchWorkgroups(Math.max(1,Math.ceil(t.nx/Ve)),Math.max(1,Math.ceil(t.ny/He)),1),i.end();const m=t.nx*t.ny*4;r.copyBufferToBuffer(e.mapBuf,0,e.groundReadback,0,m);const g=o.nx*o.ny*o.nz*4;s||(r.copyBufferToBuffer(e.packBuf,0,e.packReadback,0,g),r.copyBufferToBuffer(e.airBuf,0,e.airReadback,0,x*16),r.copyBufferToBuffer(e.edgeBuf,0,e.edgeReadback,0,g));const v=this.time;r.copyBufferToBuffer(e.colStats,0,e.statsReadback,0,this.byteLen(t.nx*t.ny*4)),r.copyBufferToBuffer(e.theta,0,e.surfReadback,0,this.byteLen(t.nx*t.ny)),a.queue.submit([r.finish()]);const b=new Uint8Array(m),k=new Uint8Array(g),M=new Uint8Array(g),q=new Uint16Array(x*8),z=async(R,L,O)=>{if(s)return this.fetching().get(R,O.length,(N,U)=>O.set(new Uint8Array(N),U));await L.mapAsync(GPUMapMode.READ),O.set(new Uint8Array(L.getMappedRange()).subarray(0,O.length)),L.unmap()};await Promise.all([e.statsReadback.mapAsync(GPUMapMode.READ),e.surfReadback.mapAsync(GPUMapMode.READ),e.groundReadback.mapAsync(GPUMapMode.READ),z(e.packBuf,e.packReadback,k),z(e.edgeBuf,e.edgeReadback,M),z(e.airBuf,e.airReadback,new Uint8Array(q.buffer))]),b.set(new Uint8Array(e.groundReadback.getMappedRange()).subarray(0,m)),e.groundReadback.unmap(),this.groundCache=b,this.packCache=k,this.packCacheNx=o.nx,this.packCacheNy=o.ny,this.packCacheNz=o.nz,this.airCache={nx:p,ny:f,nz:y,time:v,air:q,edge:M};const C=new Float32Array(e.statsReadback.getMappedRange()).slice(0);let S=0,T=0,j=0;const E=t.nx*t.ny;for(let R=0;R<E;R++){const L=R*4;C[L]>S&&(S=C[L]),C[L+1]>T&&(T=C[L+1]),j+=C[L+2]}this.statsCache={cloudMax:S,rainMax:T,cloudMass:j},e.statsReadback.unmap();const F=new Float32Array(e.surfReadback.getMappedRange());let _=0;const B=this.fields.theta0[0];for(let R=0;R<E;R++)_+=F[R]-B;this.lastSurfaceDth=E?_/E:0,this.fields.theta.set(F.subarray(0,E),0),e.surfReadback.unmap(),this.packDirty=!1}surfaceDth(){return this.lastSurfaceDth}async packGpuMap(t,e){if(!this.b||t!=="refl")return!1;const a=this.grid,o=this.b,r=this.dev();this.setUniforms(a,1);const i=a.nx*a.ny,s=new Float32Array(i+2*a.nz);s.set(Ue(a,this.fields));for(let d=0;d<a.nz;d++)s[i+2*d]=Xt(this.fields.p0[d]),s[i+2*d+1]=this.fields.rho0[d];this.writeBuffer(o.radarAux,s);const l=r.device.createCommandEncoder(),c=l.beginComputePass();this.passedOn(c,"singles"),c.setPipeline(this.pipe.get("mapRefl")),c.setBindGroup(0,this.unifBG),c.setBindGroup(1,this.cachedBG("mapRefl",[o.theta,o.qr,o.qi,o.qs,o.qg,o.qh,o.radarAux,o.mapBuf])),c.dispatchWorkgroups(Math.max(1,Math.ceil(a.nx/Ve)),Math.max(1,Math.ceil(a.ny/He)),1),c.end();const h=a.nx*a.ny*4;l.copyBufferToBuffer(o.mapBuf,0,o.mapReadback,0,h),r.queue.submit([l.finish()]),await o.mapReadback.mapAsync(GPUMapMode.READ);const u=new Uint8Array(o.mapReadback.getMappedRange());return e.set(u.subarray(0,Math.min(e.length,h))),o.mapReadback.unmap(),this.mapCache=e.slice(0,h),!0}async packGpuGround(t){if(!this.b)return!1;if(!this.packDirty&&this.groundCache)return t.set(this.groundCache.subarray(0,Math.min(t.length,this.groundCache.length))),!0;const e=this.grid,a=this.b,o=this.dev();this.setUniforms(e,1);const r=o.device.createCommandEncoder(),i=r.beginComputePass();i.setPipeline(this.pipe.get("groundCover")),i.setBindGroup(0,this.unifBG),i.setBindGroup(1,this.cachedBG("groundCover",[a.rainAccum,a.snowDepth,a.mapBuf])),i.dispatchWorkgroups(Math.max(1,Math.ceil(e.nx/Ve)),Math.max(1,Math.ceil(e.ny/He)),1),i.end();const s=e.nx*e.ny*4;r.copyBufferToBuffer(a.mapBuf,0,a.groundReadback,0,s),o.queue.submit([r.finish()]),await a.groundReadback.mapAsync(GPUMapMode.READ);const l=new Uint8Array(a.groundReadback.getMappedRange());return t.set(l.subarray(0,Math.min(t.length,s))),a.groundReadback.unmap(),this.groundCache=t.slice(0,s),!0}async syncFields(){await this.readbackFields()}async readbackFields(){var u,d,p;const t=this.grid,e=t.n,a=e>=vi,o=a?null:this.ensureReadback();if(!this.b||!a&&!o)return;const r=this.b,i=this.dev(),s=t.nx*t.ny,l=[["theta",e],["qv",e],["qc",e],["qr",e],["p",e],["qi",e],["qs",e],["qg",e],["qh",e],["u",t.nu],["v",t.nv],["w",t.nw],["rainAccum",s],["precipRate",s],["snowDepth",s]],c=i.device.createCommandEncoder();if(this.singlesOld){const f=c.beginComputePass();this.passedOn(f,"singles"),f.end()}if(o)for(const[f,y]of l)c.copyBufferToBuffer(r[f],0,o[f],0,this.byteLen(y));i.queue.submit([c.finish()]);const h=this.radiation.enabled&&this.stepCount>0?this.readGround():null;await Promise.all(l.map(async([f,y])=>{const x=this.fields[f];if(!o)return this.fetching().get(r[f],y*4,(w,m)=>x.set(new Float32Array(w),m/4));await o[f].mapAsync(GPUMapMode.READ),x.set(new Float32Array(o[f].getMappedRange()).subarray(0,y)),o[f].unmap()}));for(let f=0;f<t.ny;f++)for(let y=0;y<t.nx;y++){const x=y+f*t.nx;((u=this.land)==null?void 0:u.height)&&this.land.height[x]>.001||(this.fields.w[t.wIdx(y,f,0)]=0),this.fields.w[t.wIdx(y,f,t.nz)]=0}if(h){const f=await h,y=$e;f[0]>1&&pc(t,this.fields,x=>({ts:f[x*y],sh:f[x*y+4],lh:f[x*y+7],cdU:f[x*y+6]}),(d=this.land)==null?void 0:d.openK,this.frameU,this.frameV,(p=this.land)==null?void 0:p.height)}this.gpuStepped=!1,this.flashRates=null,this.lastFieldSyncMs=performance.now()}respawnBubble(t){var o;const a={bubbleStrength:(t==null?void 0:t.bubbleStrength)??3,bubbleRadiusFrac:t==null?void 0:t.bubbleRadiusFrac,bubbleAt:t==null?void 0:t.bubbleAt};wa(this.grid,this.fields,a,ir(this.grid,a,(o=this.land)==null?void 0:o.height)),this.fillHills(),this.b&&(this.uploadFields(this.fields,this.grid,this.b),this.gpuStepped=!1,this.flashRates=null,this.packDirty=!0)}stir(t){var a;const e=zr(this.grid,this.fields,t,(a=this.land)==null?void 0:a.height);return this.fillHills(),e&&this.b&&(this.uploadFields(this.fields,this.grid,this.b),this.gpuStepped=!1,this.flashRates=null,this.packDirty=!0),e}packVolumeRGBA(t){const e=this.packCache;if(e){const p=Math.min(t.length,e.length);t.set(e.subarray(0,p));return}const a=this.fields,{nx:o,ny:r,nz:i}=this.grid,s=ce(o,r,i,this.grid.lv),l=p=>p>25e-6?1-Math.exp(-(p-25e-6)/6e-4):0,c=p=>{const f=l(.25*a.qi[p]),y=a.qs[p],x=y>1e-8?Math.min(1,Math.pow(y/15e-5,.55)):0,w=l(.2*a.qg[p]);return Math.min(1,f+x*.85+w)},h=p=>{if(p<=0)return 0;const f=p*255;return f>=255?255:f|0},u=p=>{if(p<=0)return 0;const f=Math.pow(p/.0015,.65)*255;return f>=255?255:f|0},d=p=>{if(p<=1e-7)return 0;const f=Math.pow(p/8e-4,.65)*255;return f>=255?255:f|0};for(let p=0;p<s.nz;p++){const f=this.grid.lv.even?Math.min(i-1,p*s.sz):mr(this.grid.lv,s.nz,p).lo;for(let y=0;y<s.ny;y++){const x=Math.min(r-1,y*s.sy),w=p+s.nz*(s.ny-1-y);for(let m=0;m<s.nx;m++){const v=Math.min(o-1,m*s.sx)+o*(x+r*f),b=(m+s.nx*w)*4;t[b]=h(l(a.qc[v])),t[b+1]=h(c(v)),t[b+2]=u(a.qr[v]),t[b+3]=d(a.qh[v])}}}}packMapProduct(t,e){const a=this.grid.nx*this.grid.ny*4;if(!(e.length<a)){if(this.prepareView(),t==="ltg"){this.lightningActivity.length!==this.grid.nx*this.grid.ny&&this.sampleDisplayLightning(),du(this.grid,this.lightningActivity,e);return}if(t==="refl"){uu(this.grid,this.fields,e);return}if(ns(t)){as(t,this.grid,on(this.fields,this.frameVelocity()),e,{sunFrac:va(this.radiation,Gn(this.grid)),flash:this.flashField()});return}hu(t,this.grid,on(this.fields,this.frameVelocity()),e,{time:this.time,sun:Co(this.radiation),frame:this.frameOffset()})}}flashField(){return this.lightningActivity.length!==this.grid.nx*this.grid.ny&&this.sampleDisplayLightning(),this.lightningActivity}cloudRainStats(){if(!this.packDirty||this.statsCache.cloudMax>0||this.statsCache.rainMax>0)return{...this.statsCache};const t=this.fields;let e=0,a=0,o=0;for(let r=0;r<t.qc.length;r++){const i=t.qi[r]+t.qs[r]+t.qg[r]+t.qh[r],s=t.qc[r]+i;s>e&&(e=s),t.qr[r]>a&&(a=t.qr[r]),o+=s+t.qr[r]}return{cloudMax:e,rainMax:a,cloudMass:o}}stormRates(){return this.flashRates??(this.flashRates=fs(this.grid,this.fields))}rollLightning(t){return o3(this.grid,this.fields,t,this.stormRates())}prepareView(){const t=this.land;xl((t==null?void 0:t.openK)??null,t!=null&&t.openK?this.grid.nx:0),wl((t==null?void 0:t.height)??null,(t==null?void 0:t.water)??null,this.sstC,t??void 0)}get displayOpenK(){var t;return((t=this.land)==null?void 0:t.openK)??null}get viewOpenK(){return this.displayOpenK}get displayFields(){return this.fields}get viewGrid(){return this.grid}get viewFields(){return this.fields}setMapDomain(t){}groundCoverOffset(){return this.frameOffset()}rollDisplayLightning(t){return this.rollLightning(t)}sampleDisplayLightning(){const t=pd(this.grid,this.fields,this.stormLightningMemory,this.stormRates());return this.stormLightningMemory=t.memory,this.lightningActivity=t.product,t.candidates}getNestRect(){return null}getNestInfo(){return null}setNestFollow(t){}getNestFollow(){return!1}};P(ne,"spare",null);let io=ne;class Ls{constructor(t,e){P(this,"kind","gpu");P(this,"gpu");P(this,"host");P(this,"nestActive",!1);this.gpu=t,this.host=e,this.gpu.fullReadback=!1}get grid(){return this.gpu.grid}get displayGrid(){return this.host.displayGrid}get fields(){return this.host.fields}set fields(t){this.host.fields=t}get time(){return this.gpu.time}set time(t){this.gpu.time=t,this.host.time=t}get stepCount(){return this.gpu.stepCount}get clockPaused(){return this.gpu.clockPaused}set clockPaused(t){this.gpu.clockPaused=t,this.host.clockPaused=t}get hydrostatic(){return this.gpu.hydrostatic}set hydrostatic(t){this.gpu.hydrostatic=t,this.host.hydrostatic=t}get radiation(){return this.gpu.radiation}get vorticityStrength(){return this.gpu.vorticityStrength}set vorticityStrength(t){this.gpu.vorticityStrength=t,this.host.vorticityStrength=t}static async create(t,e,a){const o=a.surface,r=!!(o&&o.nest),i=io.take();if(await i.whenReady(),!i.available){const c=new Bn(t);return c.rebuild(t,e,a),c}if(!r){if(i.rebuild(t,e,a),await i.whenShadersReady(),!i.available){const c=new Bn(t);return c.rebuild(t,e,a),c}return i}if(i.rebuild(t,e,{...a,surface:o?{...o,nest:null}:null}),await i.whenShadersReady(),!i.available){const c=new Bn(t);return c.rebuild(t,e,a),c}const s=new Bn(t);s.rebuild(t,e,a);const l=new Ls(i,s);return l.nestActive=!0,l}rebuild(t,e,a){const o=a.surface;this.nestActive=!!(o&&o.nest),this.gpu.rebuild(t,e,o?{...a,surface:{...o,nest:null}}:a),this.host.rebuild(t,e,a)}reset(t,e){const a=e.surface;this.nestActive=!!(a&&a.nest),this.gpu.reset(t,a?{...e,surface:{...a,nest:null}}:e),this.host.reset(t,e)}setSynoptic(t){this.gpu.setSynoptic(t),this.host.setSynoptic(t)}setBoundarySoundings(t){this.gpu.setBoundarySoundings(t),this.host.setBoundarySoundings(t)}setRadiation(t){this.gpu.setRadiation(t),this.host.setRadiation(t)}setSolarHour(t){this.gpu.setSolarHour(t),this.host.setSolarHour(t)}getSolarStatus(){return this.host.getSolarStatus()}setFollowStorm(t){this.gpu.setFollowStorm(t),this.host.setFollowStorm(t)}getFollowStorm(){return this.host.getFollowStorm()}frameOffset(){return this.gpu.frameOffset()}frameVelocity(){return this.gpu.frameVelocity()}setVortices(t){const e=!!this.host.getNestRect();this.gpu.setVortices(e?[]:t),this.host.setVortices(e?t:[])}async step(t){await this.gpu.step(t),this.host.radiation.solarHour=this.gpu.radiation.solarHour,this.matchFrame(),this.host.setStormRoom(this.gpu.stormRoom),(this.nestActive||this.host.getNestRect())&&(await this.gpu.syncFields(),this.host.ingestParentFields(this.gpu.fields),this.host.time=this.gpu.time,this.host.followLargeScale(),this.host.advanceNestOnly(t),this.nestActive=!!this.host.getNestRect())}matchFrame(){const t=this.gpu.frameVelocity(),e=this.host.frameVelocity();this.host.moveFrame(t.u-e.u,t.v-e.v)}async syncDisplay(){this.nestActive&&this.host.getNestRect()||await this.gpu.syncDisplay()}async syncFields(){await this.gpu.syncFields(),this.host.ingestParentFields(this.gpu.fields)}async prepareCpuEdit(){await this.gpu.prepareCpuEdit(),this.host.ingestParentFields(this.gpu.fields)}async packGpuMap(t,e){return this.host.getNestRect()?!1:this.gpu.packGpuMap(t,e)}async packGpuGround(t){return this.host.getNestRect()?!1:this.gpu.packGpuGround(t)}surfaceDth(){if(this.host.getNestRect()){const t=this.host.displayGrid,e=this.host.displayFields,a=t.nx*t.ny;let o=0;for(let r=0;r<a;r++)o+=e.theta[r]-e.theta0[0];return a?o/a:0}return this.gpu.surfaceDth()}respawnBubble(t){this.gpu.respawnBubble(t),this.host.respawnBubble(t)}stir(t){const e=this.gpu.stir(t);return this.host.stir(t)||e}packVolumeRGBA(t){if(this.host.getNestRect()){this.host.packVolumeRGBA(t);return}this.gpu.packVolumeRGBA(t)}packMapProduct(t,e){this.host.packMapProduct(t,e)}cloudRainStats(){return this.host.getNestRect()?this.host.cloudRainStats():this.gpu.cloudRainStats()}rollLightning(t){return this.host.rollLightning(t)}setMapDomain(t){var e,a;(a=(e=this.host).setMapDomain)==null||a.call(e,t)}prepareView(){this.host.prepareView()}get displayFields(){return this.host.displayFields}get viewGrid(){return this.host.viewGrid}get viewFields(){return this.host.viewFields}get displayOpenK(){return this.host.displayOpenK}get viewOpenK(){return this.host.viewOpenK}groundCoverOffset(){return this.host.frameOffset()}rollDisplayLightning(t){return this.host.rollDisplayLightning(t)}sampleDisplayLightning(){return this.host.sampleDisplayLightning()}getNestRect(){return this.host.getNestRect()}getNestInfo(){return this.host.getNestInfo()}setNestFollow(t){this.host.setNestFollow(t)}getNestFollow(){return this.host.getNestFollow()}}function B3(n,t,e,a){const o=n*t*e*4,r=n*t*4,i=n*t*6*4;return Math.max(0,a)*(o+r+i)}class L3{constructor(t,e,a){P(this,"nx");P(this,"ny");P(this,"nz");P(this,"frames",[]);this.nx=t,this.ny=e,this.nz=a}get length(){return this.frames.length}clear(){this.frames=[]}push(t){this.frames.push(t)}get(t){return t<0||t>=this.frames.length?null:this.frames[t]}last(){return this.frames.length?this.frames[this.frames.length-1]:null}bytesUsed(){return B3(this.nx,this.ny,this.nz,this.frames.length)}}const I3=.0015,D3=8e-4,O3=3e-4,Is=.65,Md=1050;function N3(n){if(!n.even)return Math.max(1,Math.min(n.nz,Math.round(n.faceOf(Md))));const{dz:t,nz:e}=n;return Math.max(1,Math.min(10,Math.min(e,Math.round(Md/Math.max(1,t)))))}function kd(n,t){return t>1?1-.35*(n/(t-1)):1}function qd(n,t,e=null){const{nx:a,ny:o,nz:r}=n,i=a*o,s=new Float32Array(i*3),l=new Float32Array(i*3),c=N3(n.lv),h=Float32Array.from({length:c},(p,f)=>kd(f,c)**(1/Is)),u=Float32Array.from({length:c},(p,f)=>kd(f,c)**2),d=[t.qr,t.qh,t.qs];for(let p=0;p<3;p++){const f=d[p],y=p===2?u:h;for(let x=0;x<r;x++){const w=i*x;for(let m=0;m<i;m++){const g=f[w+m];if(!(g>1e-7))continue;const v=m*3+p;g>l[v]&&(l[v]=g);const b=x-(e?e[m]:0);b>=0&&b<c&&g*y[b]>s[v]&&(s[v]=g*y[b])}}}for(const p of[s,l])for(let f=0;f<p.length;f+=3)p[f]>0&&(p[f]=(p[f]/I3)**Is),p[f+1]>0&&(p[f+1]=(p[f+1]/D3)**Is),p[f+2]>0&&(p[f+2]=Math.sqrt(p[f+2]/O3));return{nx:a,ny:o,low:s,top:l}}function G3(n,t,e){const a=n.grid,o=Math.min(a.dx,a.dy),r=n.hydrostatic==="on"||n.hydrostatic==="auto"&&o>5e3,i=Tw(a.dx,a.dy,a.dz,r),s=Math.max(.25,t),l=e!=null&&e>0?e:i;return Math.max(.25,Math.min(l,i,s))}function U3(){return typeof requestAnimationFrame!="function"?Promise.resolve():new Promise(n=>{requestAnimationFrame(()=>n())})}async function W3(n,t){var d,p,f,y,x;const e=Math.max(1,t.durationSec),a=Math.max(.5,t.outputIntervalSec),o=G3(n,a,t.fixedDt),r=n.displayGrid,i=ce(r.nx,r.ny,r.nz,r.lv);(d=n.setMapDomain)==null||d.call(n,r===n.grid?"parent":"nest");const s=new L3(i.nx,i.ny,i.nz),l=n,c=async()=>{var v,b;await Promise.all([(v=l.syncDisplay)==null?void 0:v.call(l),(b=l.syncFields)==null?void 0:b.call(l)]);const w=new Uint8Array(i.nx*i.ny*i.nz*4),m=new Uint8Array(r.nx*r.ny*4);n.packVolumeRGBA(w);let g=!1;l.packGpuMap&&r===n.grid&&(g=await l.packGpuMap("refl",m)),g||n.packMapProduct("refl",m),s.push({t:n.time,solarHour:n.radiation.solarHour,volume:w,radar:m,load:qd(r,l.displayFields??n.fields,l.displayOpenK)})};await c();let h=a;for((p=t.onProgress)==null||p.call(t,{frac:0,t:n.time,frames:s.length,message:"Recording…"});n.time<e-1e-6;){if((f=t.shouldCancel)!=null&&f.call(t))throw new Error("Batch cancelled");const w=performance.now()+20;for(;performance.now()<w&&n.time<e-1e-6;){const g=e-n.time,v=n.step(Math.min(o,g));for(v&&typeof v.then=="function"&&await v;h<=e+1e-6&&n.time+1e-6>=h;)await c(),h+=a}const m=Math.min(1,n.time/e);(y=t.onProgress)==null||y.call(t,{frac:m,t:n.time,frames:s.length,message:`Integrating t=${n.time.toFixed(0)}s / ${e.toFixed(0)}s`}),await U3()}const u=s.last();return(!u||n.time-u.t>.05)&&await c(),(x=t.onProgress)==null||x.call(t,{frac:1,t:n.time,frames:s.length,message:"Done"}),s}const Ds=5,$3=120,V3=1.5,H3=.25,X3=.1,J3=.003,Y3=120,K3=23,Q3=.0155,Z3=6,tg=130;function zd(n){return .62*n/(1+n/40)}function eg(n){if(!(n>0))return 0;const t=Ds*.001*(Math.PI*ue*Fa/n)**.25;return Math.exp(-t)*(1+t+t*t/2+t*t*t/6)}function ng(n,t,e,a,o){return K3*Math.sqrt(10/Math.max(3,o))*(n+Q3*(t-611))+tg*e+.25*4187*a*Math.max(0,n)}function Ad(n,t){return!(n>0)||!(t>0)?0:1-Math.exp(-1.5*n/(ue*t*.001))}function Os(n,t,e,a,o,r){const i=new Float32Array(n.length);for(let s=0;s<e;s++){let l=s+o;if(r&&(l=(l%e+e)%e),!(l<0||l>=e))for(let c=0;c<t;c++){let h=c+a;r&&(h=(h%t+t)%t),h>=0&&h<t&&(i[c+s*t]=n[h+l*t])}}return i}class Sd{constructor(){P(this,"nx",0);P(this,"ny",0);P(this,"mass",new Float32Array(0));P(this,"typical",new Float32Array(0));P(this,"largest",new Float32Array(0));P(this,"offI",0);P(this,"offJ",0);P(this,"time",NaN);P(this,"cornerI",0);P(this,"cornerJ",0)}clear(){this.nx=this.ny=0,this.time=NaN}observe(t,e,a,o,r,i=0,s=0,l=null){const{nx:c,ny:h,nz:u,lv:d}=t,p=c*h;(this.nx!==c||this.ny!==h||o<this.time)&&(this.nx=c,this.ny=h,this.mass=new Float32Array(p),this.typical=new Float32Array(p),this.largest=new Float32Array(p),this.cornerI=Math.round(i/t.dx),this.cornerJ=Math.round(s/t.dy),this.time=o),this.follow(t,i/t.dx,s/t.dy);const f=o-this.time;if(this.time=o,!(f>0))return;const y=Math.min(f,Y3),{mass:x,typical:w,largest:m}=this;for(let g=0;g<h;g++)for(let v=0;v<c;v++){const b=v+g*c,k=x[b]>0,M=a[b];if(!k&&M<Ds)continue;const q=l?Math.min(u-1,l[b]):0,z=b+p*q,A=e.rho0[q];if(k){const j=Math.max(0,Math.min(1,typeof r=="number"?r:r(b)));let E=0;if(j>0)for(let B=q;B<u&&E<1;B++){const R=b+p*B;E+=(e.qc[R]+e.qi[R]+.5*(e.qs[R]+e.qg[R]))*e.rho0[B]*d.h[B]}const F=e.p0[q],_=ng(yt(e.theta[z],F)-273.15,e.qv[z]*F/(.622+e.qv[z]),j*Math.exp(-E/.2),e.qr[z]*A*Z3,w[b]);_>0&&this.melt(b,2e3*_*f/(ue*At))}if(M<Ds||e.qh[z]<X3*e.qr[z])continue;const C=eg(e.qh[z]*A);if(C<H3)continue;const S=C*e.qh[z]*A*Wo(e.qh[z],A)*y,T=x[b]+S;w[b]=(w[b]*x[b]+zd(M)*S)/T,x[b]=T,m[b]=Math.max(m[b],M)}}melt(t,e){const a=this.typical[t],o=Math.max(1,3*1500*this.mass[t]/(ue*a)),r=e/o,i=this.largest[t]-r,s=a-r;if(i<V3||s<=.1*a||Ad(this.mass[t],a)<J3){this.mass[t]=this.typical[t]=this.largest[t]=0;return}this.mass[t]*=(s/a)**3,this.typical[t]=Math.max(s,.8*zd(i)),this.largest[t]=i}follow(t,e,a){const o=Math.round(e)-this.cornerI,r=Math.round(a)-this.cornerJ;if(this.cornerI+=o,this.cornerJ+=r,this.offI=e-this.cornerI,this.offJ=a-this.cornerJ,!o&&!r)return;const i=s=>Os(s,this.nx,this.ny,o,r,t.wrap);this.mass=i(this.mass),this.typical=i(this.typical),this.largest=i(this.largest)}pack(t){const e=this.nx*this.ny;if(!(t.length<e*4))for(let a=0;a<e;a++){const o=this.mass[a]>0;t[a*4+2]=o?Math.min(255,Math.ceil(255*this.largest[a]/$3)):0,t[a*4+3]=o?Math.round(255*Ad(this.mass[a],this.typical[a])):0}}}const bi=25,Cd=25,ag=60;class og{constructor(){P(this,"marks",null);P(this,"time",NaN);P(this,"cornerI",0);P(this,"cornerJ",0);P(this,"changed",!1);P(this,"stormy",!1);P(this,"told",-1/0)}clear(){this.marks=null,this.time=NaN,this.changed=!1,this.stormy=!1,this.told=-1/0}observe(t,e,a,o,r=0,i=0,s={u:0,v:0},l=null){const{nx:c,ny:h,nz:u}=t,d=Math.round(r/t.dx),p=Math.round(i/t.dy);let f=this.marks;if(!f||f.nx!==c||f.ny!==h||a<this.time){const m=()=>new Float32Array(c*h);f=this.marks={nx:c,ny:h,u:m(),v:m(),hail:m(),recent:{u:m(),v:m(),hail:m()}},this.stormy=!1,this.told=-1/0,this.cornerI=d,this.cornerJ=p,this.changed=!1}this.time=a;const y=d-this.cornerI,x=p-this.cornerJ;if(y||x){for(const m of["u","v","hail"])f[m]=Os(f[m],c,h,y,x,t.wrap),f.recent[m]=Os(f.recent[m],c,h,y,x,t.wrap);this.cornerI=d,this.cornerJ=p,this.changed=!0}const w=f.recent;for(let m=0;m<h;m++)for(let g=0;g<c;g++){const v=g+c*m,b=l?Math.min(u-1,l[v]):0,k=t.uCenter(e.u,g,m,b)+s.u,M=t.vCenter(e.v,g,m,b)+s.v,q=k*k+M*M;q>f.u[v]*f.u[v]+f.v[v]*f.v[v]&&(f.u[v]=k,f.v[v]=M,q>bi*bi&&(this.changed=!0)),q>w.u[v]*w.u[v]+w.v[v]*w.v[v]&&(w.u[v]=k,w.v[v]=M,q>bi*bi&&(this.stormy=!0)),o&&o[v]>w.hail[v]&&(w.hail[v]=o[v],o[v]>Cd&&(this.stormy=!0)),o&&o[v]>f.hail[v]&&(f.hail[v]=o[v],o[v]>Cd&&(this.changed=!0))}}take(t=!1){const e=this.marks;if(!e||!(t||this.changed||this.stormy&&this.time-this.told>=ag))return null;this.changed=this.stormy=!1,this.told=this.time;const a=i=>({u:i.u.slice(),v:i.v.slice(),hail:i.hail.slice()}),o=e.recent,r={nx:e.nx,ny:e.ny,...a(e),recent:a(t?e:o)};for(const i of[o.u,o.v,o.hail])i.fill(0);return r}}const ut=80,_e=10,Tt=80,Mi=300,Zt=ut*Tt/2,jd=2,Td=6,ig=.25,rg=150,sg=180,lg=2.3,cg=9.81,Pd=.02,ee=Math.ceil(Zt*Math.SQRT2/Tt)+2,Fd=ut*ut,ln=Fd*_e;function hg(n){return n>0?Math.min(255,Math.pow(n/.0015,.65)*255)|0:0}const Ns=Float32Array.from({length:514},(n,t)=>{const e=.0011*Pd*(t/512)**2;return(1.6+124.9*Math.pow(e,.2046))*Math.pow(e,.525)});function ug(n){const t=Math.min(512,512*Math.sqrt(n/Pd)),e=t|0;return Ns[e]+(Ns[e+1]-Ns[e])*(t-e)}class dg{constructor(t,e,a,o){P(this,"cx");P(this,"cy");P(this,"time");P(this,"late",{x:0,y:0});P(this,"q",new Float32Array(ln));P(this,"next",new Float32Array(ln));P(this,"u",new Float32Array(ln));P(this,"v",new Float32Array(ln));P(this,"w",new Float32Array(ln));P(this,"from",new Float32Array(ln));P(this,"dry",new Float32Array(ln));P(this,"known",new Float64Array(ee));P(this,"turn",new Float64Array(ee));P(this,"out",new Float64Array(ee));P(this,"spread",new Float64Array(ee));P(this,"most",0);this.id=t,this.cx=Math.round(e/Tt)*Tt,this.cy=Math.round(a/Tt)*Tt,this.time=o}fill(){this.q.set(this.from)}look(t,e,a,o){const{nx:r,ny:i,nz:s}=t;this.most=0;const l=(d,p,f)=>f?d:Math.min(p-1,Math.max(0,d));for(let d=0;d<_e;d++){const p=t.lv.levelOf((d+.5)*Mi),f=Math.min(s-2,Math.max(0,Math.floor(p))),y=Math.min(1,Math.max(0,p-f)),x=y>.5?f+1:f,w=e.p0[x],m=Math.pow(w/1e5,287/1004),g=ct().evapRain*Math.max(.2,ct().microphysicsPace);for(let v=0;v<ut;v++){const b=l((this.cy+(v+.5)*Tt-Zt-a.north)/t.dy-.5,i,t.wrap),k=Math.floor(b),M=b-k,q=t.nearJ(k),z=t.nearJ(k+1);for(let A=0;A<ut;A++){const C=l((this.cx+(A+.5)*Tt-Zt-a.east)/t.dx-.5,r,t.wrap),S=Math.floor(C),T=C-S,j=t.nearI(S),E=t.nearI(S+1);let F=0,_=0,B=0,R=0,L=0,O=0;for(let I=0;I<8;I++){const D=I&1?E:j,G=I&2?z:q,J=f+(I>>2),Y=(I&1?T:1-T)*(I&2?M:1-M)*(I>>2?y:1-y);if(Y===0)continue;F+=Y*t.uCenter(e.u,D,G,J),_+=Y*t.vCenter(e.v,D,G,J),B+=Y*t.wCenter(e.w,D,G,J);const W=t.idx(D,G,J);R+=Y*e.qr[W],L+=Y*e.qv[W],O+=Y*e.theta[W]}const N=A+ut*(v+ut*d);this.u[N]=F,this.v[N]=_,this.w[N]=B,this.from[N]=R;const U=Math.max(1e-6,Ae(ze(O*m),w));this.dry[N]=g*Math.max(0,1-L/U)/(.001*e.rho0[x]*(54e4+255e6/(w*U))),R>this.most&&(this.most=R)}}}const c=new Float64Array(ee),h=new Float64Array(ee),u=Math.min(_e,Math.round(1500/Mi));for(let d=0;d<u;d++)for(let p=0;p<ut;p++){const f=this.cy+(p+.5)*Tt-Zt-o.y;for(let y=0;y<ut;y++){const x=this.cx+(y+.5)*Tt-Zt-o.x,w=x*x+f*f,m=Math.min(ee-1,Math.floor(Math.sqrt(w)/Tt)),g=y+ut*(p+ut*d);c[m]+=(x*this.v[g]-f*this.u[g])/Math.max(w,Tt*Tt),h[m]++}}for(let d=0;d<ee;d++)this.known[d]=h[d]?c[d]/h[d]:0}follow(t){const e=Math.round((t.x-this.cx)/Tt),a=Math.round((t.y-this.cy)/Tt);if(e===0&&a===0)return!1;this.cx+=e*Tt,this.cy+=a*Tt;const o=r=>{this.next.set(r);for(let i=0;i<_e;i++)for(let s=0;s<ut;s++){const l=Math.min(ut-1,Math.max(0,s+a));for(let c=0;c<ut;c++){const h=Math.min(ut-1,Math.max(0,c+e));r[c+ut*(s+ut*i)]=this.next[h+ut*(l+ut*i)]}}};for(const r of[this.q,this.u,this.v,this.w,this.from,this.dry])o(r);return!0}step(t,e){if(this.follow(t),this.most<1e-7){this.q.fill(0);return}const a=Ar(Math.max(1e-4,.5*this.most),1.1),o=t.core*t.core;for(let w=0;w<ee;w++){const m=w*Tt,g=t.spin*2*t.wind*t.core/(m*m+o),v=this.known[Math.min(ee-1,w)],b=1-Ed(.6*Zt,.95*Zt,m);this.turn[w]=t.spin*Math.max(0,t.spin*(g-v))*b;const k=v+this.turn[w];this.out[w]=Math.min(25,a*k*k*m/cg)*b}for(let w=0;w<ee;w++){const m=Math.max(0,w-1),g=Math.min(ee-1,w+1),v=Math.max(w,.5)*Tt;this.spread[w]=(g*this.out[g]-m*this.out[m])/((g-m)*v)}const{q:r,next:i,u:s,v:l,w:c,from:h,turn:u,out:d,spread:p,dry:f}=this,y=Math.max(this.most*2.5,1e-6),x=.4*t.wind;for(let w=0;w<_e;w++){const m=(w+.5)*Mi,g=Math.min(1,m/Math.max(500,t.base)),v=t.x+(t.topX-t.x)*g-this.cx+Zt,b=t.y+(t.topY-t.y)*g-this.cy+Zt,k=w===0?.3:0,M=Math.min(1,m/600);for(let q=0;q<ut;q++)for(let z=0;z<ut;z++){const A=z+ut*(q+ut*w),C=(z+.5)*Tt-v,S=(q+.5)*Tt-b,T=Math.sqrt(C*C+S*S);if(T>Zt){i[A]=h[A];continue}const j=Math.min(ee-1.001,T/Tt),E=j|0,F=j-E,_=u[E]+(u[E+1]-u[E])*F,B=Math.min(16,Math.max(1,Math.ceil(Math.abs(_)*e/ig))),R=e/B;let L=C,O=S;for(let Y=0;Y<B;Y++){const W=Math.sqrt(L*L+O*O),X=Math.min(ee-1.001,W/Tt),$=X|0,it=X-$,Mt=u[$]+(u[$+1]-u[$])*it,et=d[$]+(d[$+1]-d[$])*it-(W>t.core?k*Math.abs(Mt)*W:0),lt=-.5*Mt*R,xt=1/(1+lt*lt),St=(1-lt*lt)*xt,Ct=2*lt*xt,It=W>1?Math.max(0,1-et*R/W):1,ft=(L*St-O*Ct)*It-s[A]*R;O=(L*Ct+O*St)*It-l[A]*R,L=ft}const N=c[A]+x*M*Math.exp(-(T*T)/o),U=(L+v)/Tt-.5,I=(O+b)/Tt-.5,D=(m-(N-a)*e)/Mi-.5;let G;if(U<0||I<0||D>_e-1||U>ut-1||I>ut-1?G=Gs(h,U,I,D):G=fg(r,U,I,D),G>1e-8){const Y=p[E]+(p[E+1]-p[E])*F;G*=Math.exp(-Math.max(-.02,Y)*e),G=Math.max(0,G-f[A]*ug(G)*e)}const J=T<2*t.core?0:e/(600-540*Ed(.6*Zt,.95*Zt,T));G+=(h[A]-G)*J,i[A]=G>1e-8?Math.min(y,G):0}}this.q=i,this.next=r}hidden(t){let e=0;const a=24;for(let o=0;o<a;o++){const r=Math.cos(o/a*2*Math.PI),i=Math.sin(o/a*2*Math.PI);let s=0;for(let l=1.3*t.core;l<2800;l+=Tt){const c=(t.x+r*l-this.cx+Zt)/Tt-.5,h=(t.y+i*l-this.cy+Zt)/Tt-.5,u=1100*Gs(this.q,c,h,.5);u>1e-4&&(s+=.365*Math.pow(21.6*u,.63)*Tt/1e3)}s>lg&&e++}return e/a}}function Ed(n,t,e){const a=Math.min(1,Math.max(0,(e-n)/(t-n)));return a*a*(3-2*a)}function Gs(n,t,e,a){t=Math.min(ut-1.001,Math.max(0,t)),e=Math.min(ut-1.001,Math.max(0,e)),a=Math.min(_e-1.001,Math.max(0,a));const o=t|0,r=e|0,i=a|0,s=t-o,l=e-r,c=a-i,h=o+ut*(r+ut*i),u=d=>(n[d]*(1-s)+n[d+1]*s)*(1-l)+(n[d+ut]*(1-s)+n[d+ut+1]*s)*l;return u(h)*(1-c)+u(h+Fd)*c}function fg(n,t,e,a){const o=t|0,r=e|0;if(o<1||r<1||o>ut-3||r>ut-3)return Gs(n,t,e,a);a=Math.min(_e-1.001,Math.max(0,a));const i=a|0,s=t-o,l=e-r,c=a-i,h=s*(-.5+s*(1-.5*s)),u=1+s*s*(-2.5+1.5*s),d=s*(.5+s*(2-1.5*s)),p=s*s*(-.5+.5*s),f=l*(-.5+l*(1-.5*l)),y=1+l*l*(-2.5+1.5*l),x=l*(.5+l*(2-1.5*l)),w=l*l*(-.5+.5*l);let m=0;for(let g=0;g<2;g++){const v=g?c:1-c;if(v===0)continue;const b=o+ut*(r+ut*(i+g)),k=b+ut,M=Math.min(n[b],n[b+1],n[k],n[k+1]),q=Math.max(n[b],n[b+1],n[k],n[k+1]);if(q===0)continue;const z=b-ut,A=k+ut,C=f*(h*n[z-1]+u*n[z]+d*n[z+1]+p*n[z+2])+y*(h*n[b-1]+u*n[b]+d*n[b+1]+p*n[b+2])+x*(h*n[k-1]+u*n[k]+d*n[k+1]+p*n[k+2])+w*(h*n[A-1]+u*n[A]+d*n[A+1]+p*n[A+2]);m+=v*Math.min(q,Math.max(M,C))}return m}class mg{constructor(){P(this,"patches",[]);P(this,"grid",null);P(this,"fields",null);P(this,"frame",null);P(this,"fresh",!1)}clear(){this.patches=[],this.grid=this.fields=this.frame=null}observe(t,e,a){this.grid=t,this.fields=e,this.frame=a,this.fresh=!0}advance(t,e){if(!this.grid||!this.fields||!this.frame)return;const a=[...e].sort((o,r)=>r.wind-o.wind).slice(0,jd);this.patches=this.patches.filter(o=>a.some(r=>r.id===o.id));for(const o of a){let r=this.patches.find(s=>s.id===o.id);const i=r&&Math.hypot(o.x-r.cx,o.y-r.cy)>Zt;for(!r||i||t-r.time>rg||t<r.time?(this.patches=this.patches.filter(s=>s!==r),r=new dg(o.id,o.x,o.y,t-Math.min(sg,Math.max(0,t))),r.look(this.grid,this.fields,this.frame,o),r.fill(),this.patches.push(r)):this.fresh&&r.look(this.grid,this.fields,this.frame,o);t-r.time>=Td;){const s=Td;r.time+=s;const l=t-r.time;r.step({...o,x:o.x-o.u*l,y:o.y-o.v*l,topX:o.topX-o.u*l,topY:o.topY-o.v*l},s)}r.late={x:o.u*(t-r.time),y:o.v*(t-r.time)},o.rain=r.hidden(o)}this.fresh=!1}rainOf(t){var e;return((e=this.patches.find(a=>a.id===t))==null?void 0:e.q)??null}pack(){if(!this.patches.length)return null;const t=ln,e=new Uint8Array(t*jd);return this.patches.forEach((a,o)=>{for(let r=0;r<ut;r++)for(let i=0;i<_e;i++){const s=o*t+ut*(i+_e*(ut-1-r)),l=ut*(r+ut*i);for(let c=0;c<ut;c++)e[s+c]=hg(a.q[l+c])}}),{at:this.patches.map(a=>({id:a.id,x:a.cx+a.late.x,y:a.cy+a.late.y})),rain:e}}}const ra=(n,t,e)=>Math.min(e,Math.max(t,n));function pg(n,t,e,a,o={u:0,v:0},r=0){const{nx:i,ny:s}=n,l=ra(e.xn*i-.5,0,i-1),c=ra(e.yn*s-.5,0,s-1),h=Math.floor(l),u=Math.floor(c),d=l-h,p=c-u,f={T:0,qv:0,p:0,u:0,v:0,w:0};for(const[x,w,m]of[[h,u,(1-d)*(1-p)],[h+1,u,d*(1-p)],[h,u+1,(1-d)*p],[h+1,u+1,d*p]]){if(m<=0)continue;const g=yg(n,t,x,w,e,a,o);f.T+=m*g.T,f.qv+=m*g.qv,f.p+=m*g.p,f.u+=m*g.u,f.v+=m*g.v,f.w+=m*g.w}const y=Math.max(1,f.qv*f.p/(.622+f.qv));return{tC:f.T-273.15,tdC:Je(y),rh:100*y/Pi(f.T),hPa:f.p/100+r,u:f.u,v:f.v,w:f.w}}function yg(n,t,e,a,o,r,i){const{nx:s,ny:l,nz:c,lv:h}=n,u=e+a*s,d=r?Math.min(c-1,r[u]):0,p=h.zf[d],f=1-ra(o.agl/1e3,0,1),y=Math.max(1,o.agl+(o.land-p)*(1-f)),x=Math.min(h.zc[c-1],p+y),w=ra(h.levelOf(x),d,c-1),m=Math.min(c-1,Math.floor(w)),g=w-m,v=Math.min(c-1,m+1),b=n.idx(e,a,m),k=n.idx(e,a,v),M=(B,R)=>B+(R-B)*g;let q=M(t.theta[b],t.theta[k]),z=Math.max(0,M(t.qv[b],t.qv[k])),A=M(n.uCenter(t.u,e,a,m),n.uCenter(t.u,e,a,v))+i.u,C=M(n.vCenter(t.v,e,a,m),n.vCenter(t.v,e,a,v))+i.v,S=M(n.wCenter(t.w,e,a,m),n.wCenter(t.w,e,a,v));const j=M(t.rho0[m],t.rho0[v])*M(t.p[b],t.p[k]),E=h.zc[d];let F=Math.exp(M(Math.log(t.p0[m]),Math.log(t.p0[v])));if(x<E){const B=E-p,R=x-p;F=t.p0[d]+t.rho0[d]*Nt*(E-x);const L=1-ra(Math.log(R/2)/Math.log(Math.max(2.1,B)/2),0,1);if(t.t2m){const O=t.p0[d]+t.rho0[d]*Nt*(B-2),N=z<=Pt(yt(q,t.p0[d]),t.p0[d]),U=mc(n,t,d,r?p-o.land:0);q+=(t.t2m[u]/Xt(O*U.p)-U.th-q)*L,N&&(z=Math.min(z,Pt(yt(q,F),F)))}if(t.wind10&&B>10){const O=Math.hypot(A,C),N=O>.1?Math.min(1,t.wind10[u]/O):1,U=1-ra(Math.log(Math.max(R,10)/10)/Math.log(B/10),0,1),I=1+(N-1)*U;A*=I,C*=I}S*=R/B}const _=x-(o.land+o.agl);if(r&&_!==0){const[B,R]=[Zi(n,t,x),Zi(n,t,x-_)];q+=R.th-B.th,z=Math.max(0,z+R.qv-B.qv),F*=R.p/B.p}return{T:yt(q,F),qv:z,p:F+j,u:A,v:C,w:S}}let In="cpu",H=null,ki=null;function xg(n){const t=n;if(typeof t.surfaceDth=="function")return t.surfaceDth();const e=n.grid,a=n.fields,o=e.nx*e.ny;if(a.theta.length<o)return 0;let r=0;const i=a.theta0[0];for(let s=0;s<o;s++)r+=a.theta[s]-i;return o?r/o:0}function wg(){const n=Gt();return n.enabled===!1?[]:n.fronts.filter(t=>t.enabled&&t.points.length>=2).map(t=>({id:t.id,kind:t.kind,enabled:t.enabled,points:t.points.map(e=>({x:e.x,y:e.y})),strength:t.strength,weight:t.weight,leaving:t.leaving,pull:t.pull&&[...t.pull]}))}let Us={cloudMax:0,rainMax:0,cloudMass:0},qi=0,ro=0;function gg(){if(!H)return[];const n=performance.now(),t=ro?Math.min(.3,Math.max(0,(n-ro)/1e3)):1/60;return ro=n,t<=0?[]:H.rollDisplayLightning(t)}function Pg(n){return n}const cn=new cp,zi=new mg,Ws=new Bw;let $s=!1,so=-1,Vs=-1/0,Ai=null,Hs=null;const ke=new Sd,Xs=new Sd,Js=new og;function _d(){cn.clear((H==null?void 0:H.time)??0),Ws.clear(),zi.clear(),so=-1,Vs=-1/0,Qs=-1,Ai=null,Hs=null,ke.clear(),Xs.clear(),Js.clear()}function lo(n){const t=n.getNestInfo(),e=n.frameOffset();return{east:t?Math.min(t.x0,t.x1)*n.grid.xExtent:0,north:t?Math.min(t.y0,t.y1)*n.grid.yExtent:0,groundEast:e.east,groundNorth:e.north,move:n.frameVelocity(),wrap:n.grid.wrap}}function vg(n,t,e){const a=Math.max(e.displayGrid.dx,e.displayGrid.dy);return{x:n.x*e.grid.xExtent-t.east,y:n.y*e.grid.yExtent-t.north,reach:Math.max(4e3,2*a)}}function bg(){if(!H)return;const n=!!H.syncFields,t=Math.abs(H.time-Vs);if(n?un===so:t<10)return;so=un,Vs=H.time;const e=H.displayGrid,a=H.displayFields,o=Ge(e,a);cn.observe(e,a,H.time,o,lo(H),{x:H.grid.xExtent,y:H.grid.yExtent}),zi.observe(e,a,lo(H)),Ai={nx:e.nx,ny:e.ny,mm:Oa(e,a,o)};const r=H;Hs=qd(e,a,r.displayOpenK);const i=lo(H),{xExtent:s,yExtent:l}=H.grid,c=va(H.radiation,Gn(e,i.east+(e.xExtent-s)/2,i.north+(e.yExtent-l)/2));ke.observe(e,a,Ai.mm,H.time,c,i.east+i.groundEast,i.north+i.groundNorth,r.displayOpenK),a.hailLying=ke.mass,Js.observe(e,a,H.time,ke.largest,i.east+i.groundEast,i.north+i.groundNorth,i.move,r.displayOpenK);const h=r.viewFields;if(h===a)return;const u=r.viewGrid;Xs.observe(u,h,Oa(u,h,Ge(u,h)),H.time,va(H.radiation,Gn(u)),i.groundEast,i.groundNorth,r.viewOpenK),h.hailLying=Xs.mass}function hn(n){if(!H)return;const t=H,e=H.getSolarStatus();qi++,(n.refreshStats||n.volume||qi>=24)&&(Us=H.cloudRainStats(),qi=0);const a=Us,o=[];if(n.volume&&o.push(n.volume.buffer),n.air&&o.push(n.air.air.buffer,n.air.edge.buffer),n.map&&o.push(n.map.buffer),n.closedMap&&o.push(n.closedMap.rgba.buffer),n.swath&&o.push(n.swath.buffer),n.coldPool&&o.push(n.coldPool.buffer),n.field&&o.push(n.field.buffer),n.ground&&o.push(n.ground.buffer),n.probe&&o.push(n.probe.levels.buffer),n.section&&o.push(n.section.rgba.buffer),n.marks)for(const c of[n.marks,n.marks.recent])c&&o.push(c.u.buffer,c.v.buffer,c.hail.buffer);const r=H.frameOffset();cn.advance(H.time);const i=cn.report();zi.advance(H.time,i.active);const s=n.volume?zi.pack():null;s&&o.push(s.rain.buffer);const l={type:"state",time:H.time,cloudMax:a.cloudMax,rainMax:a.rainMax,cloudMass:a.cloudMass,solarHour:H.radiation.solarHour,sunFrac:e.sunFrac,isDay:e.isDay,clock:e.clock,label:e.label,dThSfc:xg(H),strikes:n.strikes,volume:n.volume,air:n.air??null,map:n.map,mapId:n.mapId,closedMap:n.closedMap??null,winds:n.winds,mapWinds:n.mapWinds??null,fronts:wg(),swath:n.swath??null,coldPool:n.coldPool??null,field:n.field??null,fieldMode:n.fieldMode??null,tornadoes:i,rainWrap:s,hail:n.volume?Ai:null,load:n.volume?Hs:null,marks:n.marks??null,here:n.here??null,ground:n.ground??null,hailEast:ke.nx?ke.offI/ke.nx:0,hailNorth:ke.ny?ke.offJ/ke.ny:0,frameEast:r.east,frameNorth:r.north,followStorm:H.getFollowStorm(),nest:t.getNestInfo(),probe:n.probe??null,section:n.section??null,solverKind:In};self.postMessage(l,o)}async function Ys(n,t,e){fr({nx:160,ny:160,nz:72});const a=new Bn(n);return a.rebuild(n,t,e),In="cpu",a}async function Mg(n,t,e,a="auto",o=!1){if(ki=null,o)return Ys(n,t,e);if(R3(n,a,e.surface??null))try{const r=await Ls.create(n,t,e);if(r.kind==="gpu")return fr({nx:256,ny:256,nz:96}),In="gpu",r}catch(r){console.warn("Hybrid nest init failed, falling back:",r)}if(_3(n,a,e.surface??null))try{const r=io.take();if(await r.whenReady(),r.available)return fr({nx:256,ny:256,nz:96}),r.rebuild(n,t,e),await r.whenShadersReady(),r.available?(r.hydrostatic=a,In="gpu",r):(console.warn("WebGPU rebuild failed, falling back to CPU:",r.initFailure),ki=r.initFailure??"unknown",Ys(n,t,e));console.warn("WebGPU unavailable, falling back to CPU:",r.initFailure??"unknown"),r.failedOnCard&&(ki=r.initFailure??"unknown")}catch(r){console.warn("WebGPU init failed, falling back to CPU:",r)}return Ys(n,t,e)}let Rd=Promise.resolve(),Si=!1,co=!1,un=0;const kg=450,qg=900;let Bd=0,Ld=0;function Ks(){return Math.min(qg,Math.max(kg,3*(Bd+Ld)))}let Qs=-1,Id=-1;async function Zs(n){if(!H)return;const t=H;if(!t.syncFields)return;const e=performance.now();if(!n&&e-un<Ks())return;const a=H.time;await t.syncFields(),un=e,Bd=performance.now()-e,Qs=a}let ho=null;function zg(){const n=H;n!=null&&n.syncDisplay&&(ho=Promise.all([n.syncDisplay(),Zs(!1)]).catch(t=>{console.error("Stormforge read-ahead failed",t)}))}async function Ag(n,t){var a;if(!H)return;co=!1,(a=H.setVortices)==null||a.call(H,[]);const e=(o,r)=>{self.postMessage(o,r??[])};try{const o=await W3(H,{durationSec:n,outputIntervalSec:t,shouldCancel:()=>co,onProgress:s=>e({type:"batchProgress",...s})}),r=[],i=[];for(let s=0;s<o.length;s++){const l=o.get(s);r.push(l),i.push(l.volume.buffer,l.radar.buffer),l.load&&i.push(l.load.low.buffer,l.load.top.buffer)}e({type:"batchDone",nx:o.nx,ny:o.ny,nz:o.nz,frames:r},i)}catch(o){e({type:co?"batchCancelled":"error",message:o instanceof Error?o.message:String(o)})}}self.onmessage=n=>{var t,e;if(((t=n.data)==null?void 0:t.type)==="batchCancel"){co=!0;return}if(((e=n.data)==null?void 0:e.type)==="warm"){io.warm().finally(()=>self.postMessage({type:"warmed"}));return}Rd=Rd.then(async()=>{try{await Sg(n.data)}finally{}}).catch(a=>{console.error("Stormforge worker message failed",a),self.postMessage({type:"error",message:a instanceof Error?a.message:String(a)})})};function Ci(){var e;if(!H)return;Id=un;const n=H,t=((e=n.sampleDisplayLightning)==null?void 0:e.call(n))??[];self.postMessage({type:"ltgmap",candidates:t})}async function Sg(n){var a,o,r,i,s,l;const t=n;if(ho){const c=ho;ho=null,await c}if(t.type==="stormSettings"){Ud({tornadoStrength:t.tornadoStrength,hailLimitCm:t.hailLimitCm}),Wd({enableTornadoes:t.enableTornadoes}),t.enableTornadoes||(cn.stop(),(a=H==null?void 0:H.setVortices)==null||a.call(H,[])),yx(t.singleCell);return}if(t.type==="rebuild"){try{const c=new ur(t.grid),h=t.hydrostatic??"auto";H=await Mg(c,t.sounding,t.opts,h,t.noGpu),_d(),$s=!!t.opts.largeScale,H.setRadiation(t.radiation),H.clockPaused=t.clockPaused,H.hydrostatic=h,Us={cloudMax:0,rainMax:0,cloudMass:0},qi=99,ro=0,Si=!1,hn({volume:null,map:null,mapId:null,winds:null,strikes:[],refreshStats:!0}),Ci(),self.postMessage({type:"solver",kind:In,cardFailure:ki,volumeCaps:In==="gpu"?{nx:256,ny:256,nz:96}:{nx:160,ny:160,nz:72}})}catch(c){console.error("Stormforge rebuild failed",c),self.postMessage({type:"error",message:c instanceof Error?c.message:String(c)})}return}if(!H){(t.type==="step"||t.type==="view"||t.type==="flash")&&self.postMessage({type:"error",message:"Physics is not ready."});return}const e=H;if(t.type==="reset"){e.prepareCpuEdit&&await e.prepareCpuEdit(),H.reset(t.sounding,t.opts),_d(),hn({volume:null,map:null,mapId:null,winds:null,strikes:[]});return}if(t.type==="bubble"){e.prepareCpuEdit&&await e.prepareCpuEdit(),H.respawnBubble({bubbleStrength:t.strength,bubbleRadiusFrac:t.radiusFrac??ac,bubbleAt:t.at});return}if(t.type==="tornado"){await Zs(!0);const c=H;c.prepareView(),cn.advance(H.time),cn.force(H.displayGrid,c.displayFields,t.wind,lo(H),Gt().latitudeDeg<0?-1:1,t.spin,t.at&&vg(t.at,lo(H),H))||self.postMessage({type:"tornadoRefused"});return}if(t.type==="stir"){e.prepareCpuEdit&&await e.prepareCpuEdit();const c=((o=H.stir)==null?void 0:o.call(H,t.action))??!1;self.postMessage({type:"stirred",kind:t.action.kind,changed:c});return}if(t.type==="radiation"){H.setRadiation(t.radiation);return}if(t.type==="clock"){H.clockPaused=t.paused;return}if(t.type==="ltgPause"){Si=!!t.paused,Si||(ro=0);return}if(t.type==="synoptic"){e.prepareCpuEdit&&await e.prepareCpuEdit(),H.setSynoptic(t.setup);return}if(t.type==="boundaries"){H.setBoundarySoundings(t.setup);return}if(t.type==="followStorm"){e.prepareCpuEdit&&await e.prepareCpuEdit(),H.setFollowStorm(!!t.on);return}if(t.type==="largeScale"){$s=!!t.frame,t.frame?t.start?xr(t.frame,!1):Xf(t.frame):Jf(H.time);return}if(t.type==="batchCancel"){co=!0;return}if(t.type==="batch"){await Ag(t.durationSec,t.outputIntervalSec);return}if(t.type==="step"){try{if(t.dt>1e-6){(r=H.setVortices)==null||r.call(H,cn.report().active);const u=H.time,d=H.step(t.dt,t.viewNext?zg:void 0);if(d&&typeof d.then=="function"&&await js(d,90,"A step on the graphics card"),!(H.time>u))throw new Error("The storm time did not move on")}const c=H;hn({volume:null,map:null,mapId:null,winds:null,strikes:[],refreshStats:!1}),H.syncFields?!ho&&performance.now()-un<Ks()&&Ci():Ci()}catch(c){if(console.error("Stormforge step failed",c),In==="gpu"){self.postMessage({type:"error",cardFailed:!0,message:c instanceof Error?c.message:String(c)});return}hn({volume:null,map:null,mapId:null,winds:null,strikes:[],refreshStats:!1})}return}if(t.type==="flash"){try{const c=H;hn({volume:null,map:null,mapId:null,winds:null,strikes:gg(),refreshStats:!1})}catch(c){console.error("Stormforge lightning roll failed",c),hn({volume:null,map:null,mapId:null,winds:null,strikes:[],refreshStats:!1})}return}if(t.type==="view")try{const c=H;(i=c.setMapDomain)==null||i.call(c,t.mapDomain==="nest"?"nest":"parent");const h=!!t.map||t.winds||!!t.wantSwath||!!t.wantColdPool||!!(t.fieldMode&&t.fieldMode!=="off")||!!t.probe||!!t.section,u=H,d=!!t.probe||!!t.section,p=!!u.packGpuMap,f=!!t.map&&t.map!=="refl"&&t.map!=="ltg"||!!t.wantSwath||!!t.wantColdPool||!!(t.fieldMode&&t.fieldMode!=="off")||d||t.winds,y=!!u.syncFields&&!Si&&t.wantVolume,x=$s&&Ws.due(H.time),w=x||h&&(d||!!c.getNestInfo()||!!t.map&&f);await Promise.all([(s=u.syncDisplay)==null?void 0:s.call(u),Zs(w)]),y&&un!==Id&&Ci(),c.prepareView();const m=performance.now(),g=so;bg(),so!==g&&(Ld=performance.now()-m);const v=H.displayGrid,b=c.displayFields,k=c.viewGrid,M=c.viewFields,q=x?Ws.look(k,M,H.time):null;q&&self.postMessage({type:"areaRain",...q},[q.rain.buffer]);let z=null,A=null;if(t.wantVolume){const D=ce(v.nx,v.ny,v.nz,v.lv);z=new Uint8Array(D.nx*D.ny*D.nz*4),H.packVolumeRGBA(z);const G=(l=H.packAir)==null?void 0:l.call(H);G&&(A={...G,air:G.air.slice(),edge:G.edge.slice()})}let C=null;if(t.map){C=new Uint8Array(ss(t.map,k.nx,k.ny));let D=!1;t.map==="refl"&&u.packGpuMap&&k===H.grid&&(D=await u.packGpuMap("refl",C)),D||H.packMapProduct(t.map,C)}const S=C&&t.mapWinds?ld(t.map):null,T=S?cd(k,on(M,H.frameVelocity()),S,t.windStride??4):null;let j=null;if(t.closedMap&&(!u.syncFields||Qs===H.time)){const D=performance.now(),G=new Uint8Array(ss(t.closedMap,k.nx,k.ny));H.packMapProduct(t.closedMap,G);const J=t.closedWindStride?ld(t.closedMap):null,Y=J?cd(k,on(M,H.frameVelocity()),J,t.closedWindStride):null;j={id:t.closedMap,rgba:G,winds:Y,ms:performance.now()-D}}const E=!u.syncFields||performance.now()-un<Ks()+50,F=t.winds&&(E||!u.syncFields)?Fw(v,on(b,H.frameVelocity()),void 0,t.windStride):null;let _=null;t.wantSwath&&(E||!u.syncFields)&&(_=new Uint8Array(v.nx*v.ny*4),Iw(v,b,_));let B=null;t.wantColdPool&&(E||!u.syncFields)&&(B=new Uint8Array(v.nx*v.ny*4),Gw(v,b,B));let R=null;const L=t.fieldMode&&t.fieldMode!=="off"?t.fieldMode:null;if(L&&(E||!u.syncFields)){const D=ce(v.nx,v.ny,v.nz,v.lv);R=new Uint8Array(D.nx*D.ny*D.nz*4),Vw(L,v,b,R)}let O=null;if(t.wantVolume||t.map||t.winds||t.wantSwath||t.wantColdPool){O=new Uint8Array(v.nx*v.ny*4);let D=!1;u.packGpuGround&&v===H.grid&&(D=await u.packGpuGround(O)),!D&&(E||!u.syncFields)?Nw(v,b,O):D||(O=null),O&&ke.pack(O)}const N=t.probe?Yw(k,on(M,H.frameVelocity()),t.probe.i,t.probe.j,H.time):null,U=t.section?Qw(k,M,t.section):null;let I=null;if(t.here){const D=c.getNestInfo(),G=D?D.x0+t.here.xn*(D.x1-D.x0):t.here.xn,J=D?D.y0+t.here.yn*(D.y1-D.y0):t.here.yn;I=pg(v,b,t.here,c.displayOpenK,H.frameVelocity(),Ji(G,J))}hn({volume:z,air:A,map:C,mapId:t.map,closedMap:j,winds:F,mapWinds:T,strikes:[],swath:_,coldPool:B,field:R,fieldMode:L,ground:O,probe:N,section:U,marks:t.marks?Js.take(t.marks==="all"):null,here:I,refreshStats:!!t.wantVolume})}catch(c){console.error("Stormforge view pack failed",c),hn({volume:null,map:null,mapId:null,winds:null,strikes:[],refreshStats:!1})}}self.postMessage({type:"hello"})})();
