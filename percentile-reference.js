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
      "observedMean": 4.607728,
      "sd": 1.228081,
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
          "observedMean": 5.063186,
          "sd": 1.201097
        },
        {
          "mean": 5,
          "observedMean": 5.028538,
          "sd": 1.201965
        },
        {
          "mean": 5,
          "observedMean": 4.996802,
          "sd": 1.199334
        },
        {
          "mean": 5,
          "observedMean": 4.961025,
          "sd": 1.204696
        },
        {
          "mean": 5,
          "observedMean": 4.927441,
          "sd": 1.204128
        },
        {
          "mean": 5,
          "observedMean": 4.894548,
          "sd": 1.202932
        },
        {
          "mean": 5,
          "observedMean": 4.856909,
          "sd": 1.208214
        },
        {
          "mean": 5,
          "observedMean": 4.823994,
          "sd": 1.212631
        },
        {
          "mean": 5,
          "observedMean": 4.779881,
          "sd": 1.213932
        },
        {
          "mean": 5,
          "observedMean": 4.743278,
          "sd": 1.216543
        },
        {
          "mean": 5,
          "observedMean": 4.699475,
          "sd": 1.217494
        },
        {
          "mean": 5,
          "observedMean": 4.654556,
          "sd": 1.222744
        }
      ]
    },
    "strength": {
      "mean": 5,
      "observedMean": 3.968917,
      "sd": 1.214742,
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
          "observedMean": 4.947121,
          "sd": 1.231794
        },
        {
          "mean": 5,
          "observedMean": 4.862137,
          "sd": 1.230053
        },
        {
          "mean": 5,
          "observedMean": 4.779221,
          "sd": 1.227303
        },
        {
          "mean": 5,
          "observedMean": 4.69452,
          "sd": 1.225588
        },
        {
          "mean": 5,
          "observedMean": 4.610124,
          "sd": 1.224957
        },
        {
          "mean": 5,
          "observedMean": 4.528799,
          "sd": 1.221678
        },
        {
          "mean": 5,
          "observedMean": 4.447526,
          "sd": 1.218301
        },
        {
          "mean": 5,
          "observedMean": 4.365943,
          "sd": 1.217733
        },
        {
          "mean": 5,
          "observedMean": 4.284486,
          "sd": 1.21718
        },
        {
          "mean": 5,
          "observedMean": 4.202766,
          "sd": 1.216288
        },
        {
          "mean": 5,
          "observedMean": 4.123864,
          "sd": 1.21663
        },
        {
          "mean": 5,
          "observedMean": 4.044434,
          "sd": 1.214639
        }
      ]
    },
    "attractiveness": {
      "mean": 5,
      "observedMean": 4.982518,
      "sd": 1.173126,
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
          "observedMean": 4.998864,
          "sd": 1.17459
        },
        {
          "mean": 5,
          "observedMean": 4.995494,
          "sd": 1.175112
        },
        {
          "mean": 5,
          "observedMean": 4.991549,
          "sd": 1.175218
        },
        {
          "mean": 5,
          "observedMean": 4.986575,
          "sd": 1.174819
        },
        {
          "mean": 5,
          "observedMean": 4.983213,
          "sd": 1.174683
        },
        {
          "mean": 5,
          "observedMean": 4.979424,
          "sd": 1.174467
        },
        {
          "mean": 5,
          "observedMean": 4.975085,
          "sd": 1.174453
        },
        {
          "mean": 5,
          "observedMean": 4.970367,
          "sd": 1.174601
        },
        {
          "mean": 5,
          "observedMean": 4.972535,
          "sd": 1.174937
        },
        {
          "mean": 5,
          "observedMean": 4.974641,
          "sd": 1.173528
        },
        {
          "mean": 5,
          "observedMean": 4.97555,
          "sd": 1.173533
        },
        {
          "mean": 5,
          "observedMean": 4.979088,
          "sd": 1.173424
        }
      ]
    },
    "social": {
      "mean": 5,
      "observedMean": 4.36662,
      "sd": 1.312288,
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
          "observedMean": 5.024652,
          "sd": 1.233505
        },
        {
          "mean": 5,
          "observedMean": 4.966764,
          "sd": 1.239944
        },
        {
          "mean": 5,
          "observedMean": 4.907032,
          "sd": 1.245439
        },
        {
          "mean": 5,
          "observedMean": 4.856153,
          "sd": 1.250391
        },
        {
          "mean": 5,
          "observedMean": 4.799098,
          "sd": 1.255297
        },
        {
          "mean": 5,
          "observedMean": 4.731423,
          "sd": 1.262038
        },
        {
          "mean": 5,
          "observedMean": 4.683322,
          "sd": 1.26538
        },
        {
          "mean": 5,
          "observedMean": 4.633371,
          "sd": 1.267466
        },
        {
          "mean": 5,
          "observedMean": 4.560669,
          "sd": 1.286256
        },
        {
          "mean": 5,
          "observedMean": 4.510046,
          "sd": 1.288133
        },
        {
          "mean": 5,
          "observedMean": 4.460948,
          "sd": 1.297095
        },
        {
          "mean": 5,
          "observedMean": 4.415244,
          "sd": 1.3044
        }
      ]
    },
    "creativity": {
      "mean": 5,
      "observedMean": 4.665553,
      "sd": 1.21489,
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
          "observedMean": 5.015322,
          "sd": 1.196607
        },
        {
          "mean": 5,
          "observedMean": 4.993304,
          "sd": 1.195651
        },
        {
          "mean": 5,
          "observedMean": 4.971987,
          "sd": 1.19318
        },
        {
          "mean": 5,
          "observedMean": 4.952567,
          "sd": 1.194711
        },
        {
          "mean": 5,
          "observedMean": 4.930008,
          "sd": 1.19325
        },
        {
          "mean": 5,
          "observedMean": 4.882166,
          "sd": 1.196001
        },
        {
          "mean": 5,
          "observedMean": 4.858394,
          "sd": 1.196167
        },
        {
          "mean": 5,
          "observedMean": 4.834186,
          "sd": 1.201432
        },
        {
          "mean": 5,
          "observedMean": 4.783658,
          "sd": 1.208104
        },
        {
          "mean": 5,
          "observedMean": 4.754882,
          "sd": 1.208761
        },
        {
          "mean": 5,
          "observedMean": 4.728086,
          "sd": 1.210918
        },
        {
          "mean": 5,
          "observedMean": 4.702026,
          "sd": 1.21361
        }
      ]
    },
    "health": {
      "mean": 5,
      "observedMean": 4.869476,
      "sd": 1.237459,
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
          "observedMean": 4.967572,
          "sd": 1.225525
        },
        {
          "mean": 5,
          "observedMean": 4.96411,
          "sd": 1.224257
        },
        {
          "mean": 5,
          "observedMean": 4.960124,
          "sd": 1.224496
        },
        {
          "mean": 5,
          "observedMean": 4.9576,
          "sd": 1.22284
        },
        {
          "mean": 5,
          "observedMean": 4.955196,
          "sd": 1.22341
        },
        {
          "mean": 5,
          "observedMean": 4.953736,
          "sd": 1.223367
        },
        {
          "mean": 5,
          "observedMean": 4.951756,
          "sd": 1.223891
        },
        {
          "mean": 5,
          "observedMean": 4.950511,
          "sd": 1.2245
        },
        {
          "mean": 5,
          "observedMean": 4.933673,
          "sd": 1.227295
        },
        {
          "mean": 5,
          "observedMean": 4.91785,
          "sd": 1.22888
        },
        {
          "mean": 5,
          "observedMean": 4.903251,
          "sd": 1.230982
        },
        {
          "mean": 5,
          "observedMean": 4.887626,
          "sd": 1.23382
        }
      ]
    },
    "stability": {
      "mean": 5,
      "observedMean": 4.767164,
      "sd": 1.28996,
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
          "observedMean": 4.934161,
          "sd": 1.229614
        },
        {
          "mean": 5,
          "observedMean": 4.926285,
          "sd": 1.238259
        },
        {
          "mean": 5,
          "observedMean": 4.919342,
          "sd": 1.241011
        },
        {
          "mean": 5,
          "observedMean": 4.915623,
          "sd": 1.242157
        },
        {
          "mean": 5,
          "observedMean": 4.912296,
          "sd": 1.240847
        },
        {
          "mean": 5,
          "observedMean": 4.888862,
          "sd": 1.245019
        },
        {
          "mean": 5,
          "observedMean": 4.8823,
          "sd": 1.251411
        },
        {
          "mean": 5,
          "observedMean": 4.876697,
          "sd": 1.253183
        },
        {
          "mean": 5,
          "observedMean": 4.836365,
          "sd": 1.264034
        },
        {
          "mean": 5,
          "observedMean": 4.822837,
          "sd": 1.266688
        },
        {
          "mean": 5,
          "observedMean": 4.805446,
          "sd": 1.275103
        },
        {
          "mean": 5,
          "observedMean": 4.790675,
          "sd": 1.28297
        }
      ]
    }
  },
  "height": {
    "male": {
      "mean": 69.213598,
      "sd": 3.363009,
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
          "mean": 45.317134,
          "sd": 1.941061
        },
        {
          "mean": 47.801048,
          "sd": 2.081647
        },
        {
          "mean": 50.182888,
          "sd": 2.217243
        },
        {
          "mean": 52.394541,
          "sd": 2.352805
        },
        {
          "mean": 54.402881,
          "sd": 2.479107
        },
        {
          "mean": 56.355717,
          "sd": 2.629674
        },
        {
          "mean": 58.58041,
          "sd": 2.843271
        },
        {
          "mean": 61.33864,
          "sd": 3.127036
        },
        {
          "mean": 64.251453,
          "sd": 3.348665
        },
        {
          "mean": 66.668789,
          "sd": 3.421367
        },
        {
          "mean": 68.280304,
          "sd": 3.396964
        },
        {
          "mean": 69.038645,
          "sd": 3.36907
        }
      ]
    },
    "female": {
      "mean": 64.097107,
      "sd": 3.044194,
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
          "mean": 45.126907,
          "sd": 1.943153
        },
        {
          "mean": 47.784909,
          "sd": 2.092648
        },
        {
          "mean": 50.174003,
          "sd": 2.226117
        },
        {
          "mean": 52.276348,
          "sd": 2.351379
        },
        {
          "mean": 54.309611,
          "sd": 2.50434
        },
        {
          "mean": 56.720273,
          "sd": 2.728075
        },
        {
          "mean": 59.477661,
          "sd": 2.96532
        },
        {
          "mean": 61.828464,
          "sd": 3.074143
        },
        {
          "mean": 63.304648,
          "sd": 3.066597
        },
        {
          "mean": 63.94897,
          "sd": 3.042065
        },
        {
          "mean": 64.085909,
          "sd": 3.04058
        },
        {
          "mean": 64.095508,
          "sd": 3.044247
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
      "mean": 5.080106,
      "sd": 1.885932
    },
    {
      "mean": 5.102598,
      "sd": 1.862184
    },
    {
      "mean": 5.125268,
      "sd": 1.838201
    },
    {
      "mean": 5.146652,
      "sd": 1.818806
    },
    {
      "mean": 5.167838,
      "sd": 1.796832
    },
    {
      "mean": 5.185906,
      "sd": 1.77867
    },
    {
      "mean": 5.206165,
      "sd": 1.761695
    },
    {
      "mean": 5.225098,
      "sd": 1.744393
    },
    {
      "mean": 5.245369,
      "sd": 1.726148
    },
    {
      "mean": 5.26327,
      "sd": 1.707205
    },
    {
      "mean": 5.276349,
      "sd": 1.688266
    },
    {
      "mean": 5.291628,
      "sd": 1.673401
    }
  ]
};
