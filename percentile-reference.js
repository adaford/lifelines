// Generated from seeded game lives; no real-world percentile tables.
// See calibration.reproduce below. Ages contain current same-age peer ratings;
// top-level stat and height moments describe age 18.
export const PERCENTILE_REFERENCE = {
  "calibration": {
    "samplesPerSex": 2000,
    "seedStart": 200001,
    "survivors": {
      "male": 1968,
      "female": 1967
    },
    "cryLevel": 3,
    "cryThroughAge": 1,
    "focus": {
      "work": 2,
      "social": 2,
      "family": 2,
      "self": 2,
      "sports": 0,
      "extracurricular": 0
    },
    "toddlerFocus": {
      "work": 2,
      "social": 2,
      "family": 2,
      "self": 2,
      "creative": 2
    },
    "choices": "uniform, independent seeded draws",
    "focusPolicy": "core two-point targets with optional school activities unenrolled and both sports and extracurricular inactivity penalties active; fitted to birth-condition budgets and active condition/event caps, stacked capacity changes and required minima; spare points left unused",
    "heightUnit": "inches",
    "conditionedOn": "alive at the observed age",
    "observationsByAge": [
      4000,
      3980,
      3979,
      3977,
      3974,
      3972,
      3970,
      3968,
      3965,
      3962,
      3959,
      3956,
      3953,
      3951,
      3948,
      3945,
      3944,
      3938,
      3935
    ],
    "birthVariation": {
      "skill": 0.8,
      "health": 0.8,
      "stability": 0.8,
      "appearance": 0.8,
      "inheritedAppearance": 1
    },
    "choiceStatMultiplier": 6,
    "cryBalance": {
      "neutralLevel": 3,
      "playerStep": 0.1,
      "parentStep": 0.1
    },
    "skillVariation": {
      "proportional": 0.1
    },
    "development": {
      "innateScale": 0.3
    },
    "reproduce": "node scripts/calibrate-percentiles.mjs --samples 2000 --seed 200001"
  },
  "stats": {
    "intelligence": {
      "mean": 5,
      "observedMean": 4.614846,
      "sd": 1.224048,
      "ages": [
        {
          "mean": 5,
          "observedMean": 5.013243,
          "sd": 1.20334
        },
        {
          "mean": 5,
          "observedMean": 5.037804,
          "sd": 1.20228
        },
        {
          "mean": 5,
          "observedMean": 5.061857,
          "sd": 1.203021
        },
        {
          "mean": 5,
          "observedMean": 5.081841,
          "sd": 1.203399
        },
        {
          "mean": 5,
          "observedMean": 5.092617,
          "sd": 1.201025
        },
        {
          "mean": 5,
          "observedMean": 5.100322,
          "sd": 1.201551
        },
        {
          "mean": 5,
          "observedMean": 5.06398,
          "sd": 1.200729
        },
        {
          "mean": 5,
          "observedMean": 5.029869,
          "sd": 1.201743
        },
        {
          "mean": 5,
          "observedMean": 4.998689,
          "sd": 1.198795
        },
        {
          "mean": 5,
          "observedMean": 4.963935,
          "sd": 1.203278
        },
        {
          "mean": 5,
          "observedMean": 4.931051,
          "sd": 1.202449
        },
        {
          "mean": 5,
          "observedMean": 4.898969,
          "sd": 1.200902
        },
        {
          "mean": 5,
          "observedMean": 4.861834,
          "sd": 1.205796
        },
        {
          "mean": 5,
          "observedMean": 4.829043,
          "sd": 1.210473
        },
        {
          "mean": 5,
          "observedMean": 4.785149,
          "sd": 1.211447
        },
        {
          "mean": 5,
          "observedMean": 4.749047,
          "sd": 1.21383
        },
        {
          "mean": 5,
          "observedMean": 4.705494,
          "sd": 1.214623
        },
        {
          "mean": 5,
          "observedMean": 4.661117,
          "sd": 1.218753
        }
      ]
    },
    "strength": {
      "mean": 5,
      "observedMean": 3.969263,
      "sd": 1.214845,
      "ages": [
        {
          "mean": 5,
          "observedMean": 5.025425,
          "sd": 1.223054
        },
        {
          "mean": 5,
          "observedMean": 5.032374,
          "sd": 1.223048
        },
        {
          "mean": 5,
          "observedMean": 5.038422,
          "sd": 1.224538
        },
        {
          "mean": 5,
          "observedMean": 5.033835,
          "sd": 1.226367
        },
        {
          "mean": 5,
          "observedMean": 5.031175,
          "sd": 1.230264
        },
        {
          "mean": 5,
          "observedMean": 5.033409,
          "sd": 1.233978
        },
        {
          "mean": 5,
          "observedMean": 4.947106,
          "sd": 1.231836
        },
        {
          "mean": 5,
          "observedMean": 4.862175,
          "sd": 1.230036
        },
        {
          "mean": 5,
          "observedMean": 4.779178,
          "sd": 1.227384
        },
        {
          "mean": 5,
          "observedMean": 4.694657,
          "sd": 1.225405
        },
        {
          "mean": 5,
          "observedMean": 4.610359,
          "sd": 1.224734
        },
        {
          "mean": 5,
          "observedMean": 4.529032,
          "sd": 1.221462
        },
        {
          "mean": 5,
          "observedMean": 4.447916,
          "sd": 1.218366
        },
        {
          "mean": 5,
          "observedMean": 4.366538,
          "sd": 1.217795
        },
        {
          "mean": 5,
          "observedMean": 4.285084,
          "sd": 1.217142
        },
        {
          "mean": 5,
          "observedMean": 4.203427,
          "sd": 1.216258
        },
        {
          "mean": 5,
          "observedMean": 4.124561,
          "sd": 1.216576
        },
        {
          "mean": 5,
          "observedMean": 4.044937,
          "sd": 1.214771
        }
      ]
    },
    "attractiveness": {
      "mean": 5,
      "observedMean": 4.982625,
      "sd": 1.173405,
      "ages": [
        {
          "mean": 5,
          "observedMean": 5.010893,
          "sd": 1.176351
        },
        {
          "mean": 5,
          "observedMean": 5.012495,
          "sd": 1.176796
        },
        {
          "mean": 5,
          "observedMean": 5.012797,
          "sd": 1.176789
        },
        {
          "mean": 5,
          "observedMean": 5.010025,
          "sd": 1.176504
        },
        {
          "mean": 5,
          "observedMean": 5.00734,
          "sd": 1.176474
        },
        {
          "mean": 5,
          "observedMean": 5.002633,
          "sd": 1.174787
        },
        {
          "mean": 5,
          "observedMean": 4.998889,
          "sd": 1.174578
        },
        {
          "mean": 5,
          "observedMean": 4.995496,
          "sd": 1.17514
        },
        {
          "mean": 5,
          "observedMean": 4.991602,
          "sd": 1.175226
        },
        {
          "mean": 5,
          "observedMean": 4.986648,
          "sd": 1.174835
        },
        {
          "mean": 5,
          "observedMean": 4.983289,
          "sd": 1.174749
        },
        {
          "mean": 5,
          "observedMean": 4.979499,
          "sd": 1.174534
        },
        {
          "mean": 5,
          "observedMean": 4.975138,
          "sd": 1.174551
        },
        {
          "mean": 5,
          "observedMean": 4.970397,
          "sd": 1.174718
        },
        {
          "mean": 5,
          "observedMean": 4.972566,
          "sd": 1.175054
        },
        {
          "mean": 5,
          "observedMean": 4.974646,
          "sd": 1.17364
        },
        {
          "mean": 5,
          "observedMean": 4.975657,
          "sd": 1.173812
        },
        {
          "mean": 5,
          "observedMean": 4.979195,
          "sd": 1.173703
        }
      ]
    },
    "social": {
      "mean": 5,
      "observedMean": 4.367118,
      "sd": 1.31131,
      "ages": [
        {
          "mean": 5,
          "observedMean": 5.03477,
          "sd": 1.221236
        },
        {
          "mean": 5,
          "observedMean": 5.048545,
          "sd": 1.220855
        },
        {
          "mean": 5,
          "observedMean": 5.064876,
          "sd": 1.219508
        },
        {
          "mean": 5,
          "observedMean": 5.078753,
          "sd": 1.222037
        },
        {
          "mean": 5,
          "observedMean": 5.082169,
          "sd": 1.229225
        },
        {
          "mean": 5,
          "observedMean": 5.07927,
          "sd": 1.23233
        },
        {
          "mean": 5,
          "observedMean": 5.024476,
          "sd": 1.233739
        },
        {
          "mean": 5,
          "observedMean": 4.966205,
          "sd": 1.240146
        },
        {
          "mean": 5,
          "observedMean": 4.905917,
          "sd": 1.24592
        },
        {
          "mean": 5,
          "observedMean": 4.85473,
          "sd": 1.251317
        },
        {
          "mean": 5,
          "observedMean": 4.797752,
          "sd": 1.256402
        },
        {
          "mean": 5,
          "observedMean": 4.731145,
          "sd": 1.262424
        },
        {
          "mean": 5,
          "observedMean": 4.68296,
          "sd": 1.265628
        },
        {
          "mean": 5,
          "observedMean": 4.633085,
          "sd": 1.267629
        },
        {
          "mean": 5,
          "observedMean": 4.561259,
          "sd": 1.28672
        },
        {
          "mean": 5,
          "observedMean": 4.510867,
          "sd": 1.287974
        },
        {
          "mean": 5,
          "observedMean": 4.461719,
          "sd": 1.296753
        },
        {
          "mean": 5,
          "observedMean": 4.416102,
          "sd": 1.303593
        }
      ]
    },
    "creativity": {
      "mean": 5,
      "observedMean": 4.671657,
      "sd": 1.211787,
      "ages": [
        {
          "mean": 5,
          "observedMean": 4.99259,
          "sd": 1.196998
        },
        {
          "mean": 5,
          "observedMean": 5.007186,
          "sd": 1.197507
        },
        {
          "mean": 5,
          "observedMean": 5.019191,
          "sd": 1.196379
        },
        {
          "mean": 5,
          "observedMean": 5.027558,
          "sd": 1.196141
        },
        {
          "mean": 5,
          "observedMean": 5.038483,
          "sd": 1.197669
        },
        {
          "mean": 5,
          "observedMean": 5.044366,
          "sd": 1.199044
        },
        {
          "mean": 5,
          "observedMean": 5.015778,
          "sd": 1.19652
        },
        {
          "mean": 5,
          "observedMean": 4.994488,
          "sd": 1.195441
        },
        {
          "mean": 5,
          "observedMean": 4.973768,
          "sd": 1.192933
        },
        {
          "mean": 5,
          "observedMean": 4.954793,
          "sd": 1.194268
        },
        {
          "mean": 5,
          "observedMean": 4.932733,
          "sd": 1.192509
        },
        {
          "mean": 5,
          "observedMean": 4.885695,
          "sd": 1.194453
        },
        {
          "mean": 5,
          "observedMean": 4.862234,
          "sd": 1.194372
        },
        {
          "mean": 5,
          "observedMean": 4.838335,
          "sd": 1.199768
        },
        {
          "mean": 5,
          "observedMean": 4.788652,
          "sd": 1.206204
        },
        {
          "mean": 5,
          "observedMean": 4.760119,
          "sd": 1.206585
        },
        {
          "mean": 5,
          "observedMean": 4.733735,
          "sd": 1.2084
        },
        {
          "mean": 5,
          "observedMean": 4.707776,
          "sd": 1.210844
        }
      ]
    },
    "health": {
      "mean": 5,
      "observedMean": 4.869835,
      "sd": 1.236836,
      "ages": [
        {
          "mean": 5,
          "observedMean": 4.982348,
          "sd": 1.228623
        },
        {
          "mean": 5,
          "observedMean": 4.973598,
          "sd": 1.226534
        },
        {
          "mean": 5,
          "observedMean": 4.960279,
          "sd": 1.227354
        },
        {
          "mean": 5,
          "observedMean": 4.949816,
          "sd": 1.225172
        },
        {
          "mean": 5,
          "observedMean": 4.96118,
          "sd": 1.225017
        },
        {
          "mean": 5,
          "observedMean": 4.973479,
          "sd": 1.223445
        },
        {
          "mean": 5,
          "observedMean": 4.967461,
          "sd": 1.22556
        },
        {
          "mean": 5,
          "observedMean": 4.963984,
          "sd": 1.224298
        },
        {
          "mean": 5,
          "observedMean": 4.95997,
          "sd": 1.224531
        },
        {
          "mean": 5,
          "observedMean": 4.9576,
          "sd": 1.222866
        },
        {
          "mean": 5,
          "observedMean": 4.955158,
          "sd": 1.223463
        },
        {
          "mean": 5,
          "observedMean": 4.954012,
          "sd": 1.223183
        },
        {
          "mean": 5,
          "observedMean": 4.952396,
          "sd": 1.223611
        },
        {
          "mean": 5,
          "observedMean": 4.951096,
          "sd": 1.224209
        },
        {
          "mean": 5,
          "observedMean": 4.934387,
          "sd": 1.226489
        },
        {
          "mean": 5,
          "observedMean": 4.918611,
          "sd": 1.228034
        },
        {
          "mean": 5,
          "observedMean": 4.903818,
          "sd": 1.23019
        },
        {
          "mean": 5,
          "observedMean": 4.887877,
          "sd": 1.233175
        }
      ]
    },
    "stability": {
      "mean": 5,
      "observedMean": 4.764384,
      "sd": 1.28932,
      "ages": [
        {
          "mean": 5,
          "observedMean": 5.018165,
          "sd": 1.206976
        },
        {
          "mean": 5,
          "observedMean": 4.998646,
          "sd": 1.206581
        },
        {
          "mean": 5,
          "observedMean": 4.986037,
          "sd": 1.211417
        },
        {
          "mean": 5,
          "observedMean": 4.958026,
          "sd": 1.220491
        },
        {
          "mean": 5,
          "observedMean": 4.951303,
          "sd": 1.225226
        },
        {
          "mean": 5,
          "observedMean": 4.940451,
          "sd": 1.2276
        },
        {
          "mean": 5,
          "observedMean": 4.93406,
          "sd": 1.229445
        },
        {
          "mean": 5,
          "observedMean": 4.92562,
          "sd": 1.238261
        },
        {
          "mean": 5,
          "observedMean": 4.918149,
          "sd": 1.241164
        },
        {
          "mean": 5,
          "observedMean": 4.914059,
          "sd": 1.242189
        },
        {
          "mean": 5,
          "observedMean": 4.910328,
          "sd": 1.240878
        },
        {
          "mean": 5,
          "observedMean": 4.888243,
          "sd": 1.244503
        },
        {
          "mean": 5,
          "observedMean": 4.881103,
          "sd": 1.25106
        },
        {
          "mean": 5,
          "observedMean": 4.875232,
          "sd": 1.252841
        },
        {
          "mean": 5,
          "observedMean": 4.835144,
          "sd": 1.263812
        },
        {
          "mean": 5,
          "observedMean": 4.82112,
          "sd": 1.266485
        },
        {
          "mean": 5,
          "observedMean": 4.803192,
          "sd": 1.274761
        },
        {
          "mean": 5,
          "observedMean": 4.788471,
          "sd": 1.282501
        }
      ]
    }
  },
  "height": {
    "male": {
      "mean": 69.215467,
      "sd": 3.362807,
      "ages": [
        {
          "mean": 19.64866,
          "sd": 0.762276
        },
        {
          "mean": 29.802122,
          "sd": 1.158271
        },
        {
          "mean": 34.004213,
          "sd": 1.353859
        },
        {
          "mean": 37.335093,
          "sd": 1.520141
        },
        {
          "mean": 40.172936,
          "sd": 1.660298
        },
        {
          "mean": 42.786534,
          "sd": 1.801475
        },
        {
          "mean": 45.316831,
          "sd": 1.940454
        },
        {
          "mean": 47.801658,
          "sd": 2.080828
        },
        {
          "mean": 50.183266,
          "sd": 2.216435
        },
        {
          "mean": 52.395081,
          "sd": 2.352138
        },
        {
          "mean": 54.403552,
          "sd": 2.478499
        },
        {
          "mean": 56.355758,
          "sd": 2.629376
        },
        {
          "mean": 58.580521,
          "sd": 2.842962
        },
        {
          "mean": 61.338686,
          "sd": 3.126881
        },
        {
          "mean": 64.252684,
          "sd": 3.348549
        },
        {
          "mean": 66.670339,
          "sd": 3.421132
        },
        {
          "mean": 68.282052,
          "sd": 3.396665
        },
        {
          "mean": 69.040431,
          "sd": 3.368685
        }
      ]
    },
    "female": {
      "mean": 64.098124,
      "sd": 3.043919,
      "ages": [
        {
          "mean": 19.35754,
          "sd": 0.750954
        },
        {
          "mean": 29.168257,
          "sd": 1.126157
        },
        {
          "mean": 33.479221,
          "sd": 1.342308
        },
        {
          "mean": 36.984513,
          "sd": 1.51204
        },
        {
          "mean": 39.661393,
          "sd": 1.649213
        },
        {
          "mean": 42.375259,
          "sd": 1.793963
        },
        {
          "mean": 45.127587,
          "sd": 1.943475
        },
        {
          "mean": 47.784602,
          "sd": 2.092684
        },
        {
          "mean": 50.17426,
          "sd": 2.226179
        },
        {
          "mean": 52.277157,
          "sd": 2.351194
        },
        {
          "mean": 54.31086,
          "sd": 2.504191
        },
        {
          "mean": 56.721382,
          "sd": 2.727567
        },
        {
          "mean": 59.478638,
          "sd": 2.965175
        },
        {
          "mean": 61.829377,
          "sd": 3.074142
        },
        {
          "mean": 63.305651,
          "sd": 3.066509
        },
        {
          "mean": 63.949985,
          "sd": 3.04184
        },
        {
          "mean": 64.086924,
          "sd": 3.040309
        },
        {
          "mean": 64.096524,
          "sd": 3.043973
        }
      ]
    }
  },
  "lifestyle": [
    {
      "mean": 4.97,
      "sd": 1.998775
    },
    {
      "mean": 4.978338,
      "sd": 1.9829
    },
    {
      "mean": 4.995432,
      "sd": 1.963736
    },
    {
      "mean": 5.019815,
      "sd": 1.944088
    },
    {
      "mean": 5.039448,
      "sd": 1.926071
    },
    {
      "mean": 5.058538,
      "sd": 1.909215
    },
    {
      "mean": 5.079838,
      "sd": 1.885958
    },
    {
      "mean": 5.102446,
      "sd": 1.862385
    },
    {
      "mean": 5.125312,
      "sd": 1.838283
    },
    {
      "mean": 5.146703,
      "sd": 1.819018
    },
    {
      "mean": 5.168019,
      "sd": 1.79691
    },
    {
      "mean": 5.186082,
      "sd": 1.778648
    },
    {
      "mean": 5.206143,
      "sd": 1.761573
    },
    {
      "mean": 5.22535,
      "sd": 1.744223
    },
    {
      "mean": 5.245478,
      "sd": 1.72601
    },
    {
      "mean": 5.263355,
      "sd": 1.707114
    },
    {
      "mean": 5.276141,
      "sd": 1.688481
    },
    {
      "mean": 5.291493,
      "sd": 1.673594
    }
  ]
};
