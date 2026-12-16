// Generated from seeded game lives; no real-world percentile tables.
// See calibration.reproduce below. Ages contain current same-age peer ratings;
// top-level stat and height moments describe age 18.
export const PERCENTILE_REFERENCE = {
  "calibration": {
    "samplesPerSex": 2000,
    "seedStart": 200001,
    "survivors": {
      "male": 1968,
      "female": 1971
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
      3969,
      3967,
      3965,
      3962,
      3958,
      3954,
      3954,
      3952,
      3948,
      3945,
      3944,
      3941,
      3939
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
      "observedMean": 4.602094,
      "sd": 1.223941,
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
          "observedMean": 5.081524,
          "sd": 1.203285
        },
        {
          "mean": 5,
          "observedMean": 5.092219,
          "sd": 1.200971
        },
        {
          "mean": 5,
          "observedMean": 5.099358,
          "sd": 1.201418
        },
        {
          "mean": 5,
          "observedMean": 5.061368,
          "sd": 1.199885
        },
        {
          "mean": 5,
          "observedMean": 5.027956,
          "sd": 1.201542
        },
        {
          "mean": 5,
          "observedMean": 4.996129,
          "sd": 1.199601
        },
        {
          "mean": 5,
          "observedMean": 4.959765,
          "sd": 1.201618
        },
        {
          "mean": 5,
          "observedMean": 4.926574,
          "sd": 1.200978
        },
        {
          "mean": 5,
          "observedMean": 4.894082,
          "sd": 1.200632
        },
        {
          "mean": 5,
          "observedMean": 4.856426,
          "sd": 1.204307
        },
        {
          "mean": 5,
          "observedMean": 4.822416,
          "sd": 1.208217
        },
        {
          "mean": 5,
          "observedMean": 4.775426,
          "sd": 1.209826
        },
        {
          "mean": 5,
          "observedMean": 4.737622,
          "sd": 1.216147
        },
        {
          "mean": 5,
          "observedMean": 4.690933,
          "sd": 1.217536
        },
        {
          "mean": 5,
          "observedMean": 4.64698,
          "sd": 1.220979
        }
      ]
    },
    "strength": {
      "mean": 5,
      "observedMean": 3.961914,
      "sd": 1.215558,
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
          "observedMean": 5.033239,
          "sd": 1.225596
        },
        {
          "mean": 5,
          "observedMean": 5.029814,
          "sd": 1.228841
        },
        {
          "mean": 5,
          "observedMean": 5.030916,
          "sd": 1.232114
        },
        {
          "mean": 5,
          "observedMean": 4.943162,
          "sd": 1.229611
        },
        {
          "mean": 5,
          "observedMean": 4.860184,
          "sd": 1.227675
        },
        {
          "mean": 5,
          "observedMean": 4.777438,
          "sd": 1.224536
        },
        {
          "mean": 5,
          "observedMean": 4.691668,
          "sd": 1.223369
        },
        {
          "mean": 5,
          "observedMean": 4.606342,
          "sd": 1.222924
        },
        {
          "mean": 5,
          "observedMean": 4.525488,
          "sd": 1.221726
        },
        {
          "mean": 5,
          "observedMean": 4.442264,
          "sd": 1.221765
        },
        {
          "mean": 5,
          "observedMean": 4.361452,
          "sd": 1.220751
        },
        {
          "mean": 5,
          "observedMean": 4.281783,
          "sd": 1.219939
        },
        {
          "mean": 5,
          "observedMean": 4.198933,
          "sd": 1.219794
        },
        {
          "mean": 5,
          "observedMean": 4.119026,
          "sd": 1.218633
        },
        {
          "mean": 5,
          "observedMean": 4.037945,
          "sd": 1.216515
        }
      ]
    },
    "attractiveness": {
      "mean": 5,
      "observedMean": 4.9813,
      "sd": 1.171451,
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
          "sd": 1.176491
        },
        {
          "mean": 5,
          "observedMean": 5.007315,
          "sd": 1.176451
        },
        {
          "mean": 5,
          "observedMean": 5.002684,
          "sd": 1.174743
        },
        {
          "mean": 5,
          "observedMean": 4.999421,
          "sd": 1.174776
        },
        {
          "mean": 5,
          "observedMean": 4.995271,
          "sd": 1.175365
        },
        {
          "mean": 5,
          "observedMean": 4.99145,
          "sd": 1.17525
        },
        {
          "mean": 5,
          "observedMean": 4.986694,
          "sd": 1.174792
        },
        {
          "mean": 5,
          "observedMean": 4.982726,
          "sd": 1.173812
        },
        {
          "mean": 5,
          "observedMean": 4.978859,
          "sd": 1.173179
        },
        {
          "mean": 5,
          "observedMean": 4.974183,
          "sd": 1.173112
        },
        {
          "mean": 5,
          "observedMean": 4.969524,
          "sd": 1.173104
        },
        {
          "mean": 5,
          "observedMean": 4.971639,
          "sd": 1.174071
        },
        {
          "mean": 5,
          "observedMean": 4.973371,
          "sd": 1.172854
        },
        {
          "mean": 5,
          "observedMean": 4.974997,
          "sd": 1.172787
        },
        {
          "mean": 5,
          "observedMean": 4.97816,
          "sd": 1.172601
        }
      ]
    },
    "social": {
      "mean": 5,
      "observedMean": 4.41032,
      "sd": 1.302072,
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
          "observedMean": 5.078353,
          "sd": 1.221848
        },
        {
          "mean": 5,
          "observedMean": 5.081553,
          "sd": 1.228653
        },
        {
          "mean": 5,
          "observedMean": 5.077956,
          "sd": 1.231401
        },
        {
          "mean": 5,
          "observedMean": 5.025339,
          "sd": 1.234433
        },
        {
          "mean": 5,
          "observedMean": 4.969574,
          "sd": 1.238222
        },
        {
          "mean": 5,
          "observedMean": 4.912812,
          "sd": 1.241861
        },
        {
          "mean": 5,
          "observedMean": 4.860538,
          "sd": 1.246928
        },
        {
          "mean": 5,
          "observedMean": 4.803502,
          "sd": 1.251654
        },
        {
          "mean": 5,
          "observedMean": 4.752855,
          "sd": 1.251128
        },
        {
          "mean": 5,
          "observedMean": 4.701694,
          "sd": 1.254833
        },
        {
          "mean": 5,
          "observedMean": 4.652136,
          "sd": 1.256715
        },
        {
          "mean": 5,
          "observedMean": 4.60022,
          "sd": 1.27062
        },
        {
          "mean": 5,
          "observedMean": 4.553331,
          "sd": 1.272169
        },
        {
          "mean": 5,
          "observedMean": 4.503912,
          "sd": 1.278898
        },
        {
          "mean": 5,
          "observedMean": 4.45783,
          "sd": 1.294184
        }
      ]
    },
    "creativity": {
      "mean": 5,
      "observedMean": 4.703602,
      "sd": 1.217063,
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
          "observedMean": 5.027493,
          "sd": 1.196515
        },
        {
          "mean": 5,
          "observedMean": 5.038357,
          "sd": 1.198073
        },
        {
          "mean": 5,
          "observedMean": 5.044149,
          "sd": 1.199526
        },
        {
          "mean": 5,
          "observedMean": 5.016264,
          "sd": 1.19749
        },
        {
          "mean": 5,
          "observedMean": 4.994777,
          "sd": 1.198297
        },
        {
          "mean": 5,
          "observedMean": 4.97288,
          "sd": 1.195574
        },
        {
          "mean": 5,
          "observedMean": 4.953958,
          "sd": 1.199372
        },
        {
          "mean": 5,
          "observedMean": 4.931531,
          "sd": 1.19881
        },
        {
          "mean": 5,
          "observedMean": 4.904378,
          "sd": 1.200482
        },
        {
          "mean": 5,
          "observedMean": 4.880637,
          "sd": 1.200304
        },
        {
          "mean": 5,
          "observedMean": 4.857115,
          "sd": 1.205668
        },
        {
          "mean": 5,
          "observedMean": 4.8219,
          "sd": 1.208073
        },
        {
          "mean": 5,
          "observedMean": 4.792801,
          "sd": 1.209853
        },
        {
          "mean": 5,
          "observedMean": 4.765259,
          "sd": 1.212709
        },
        {
          "mean": 5,
          "observedMean": 4.739594,
          "sd": 1.215165
        }
      ]
    },
    "health": {
      "mean": 5,
      "observedMean": 4.869322,
      "sd": 1.244829,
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
          "observedMean": 4.949764,
          "sd": 1.225121
        },
        {
          "mean": 5,
          "observedMean": 4.961298,
          "sd": 1.224657
        },
        {
          "mean": 5,
          "observedMean": 4.973693,
          "sd": 1.223155
        },
        {
          "mean": 5,
          "observedMean": 4.967458,
          "sd": 1.225044
        },
        {
          "mean": 5,
          "observedMean": 4.963857,
          "sd": 1.225004
        },
        {
          "mean": 5,
          "observedMean": 4.961478,
          "sd": 1.225381
        },
        {
          "mean": 5,
          "observedMean": 4.958241,
          "sd": 1.224496
        },
        {
          "mean": 5,
          "observedMean": 4.956948,
          "sd": 1.225286
        },
        {
          "mean": 5,
          "observedMean": 4.956219,
          "sd": 1.224678
        },
        {
          "mean": 5,
          "observedMean": 4.952408,
          "sd": 1.227261
        },
        {
          "mean": 5,
          "observedMean": 4.950261,
          "sd": 1.228076
        },
        {
          "mean": 5,
          "observedMean": 4.93384,
          "sd": 1.228883
        },
        {
          "mean": 5,
          "observedMean": 4.916885,
          "sd": 1.232929
        },
        {
          "mean": 5,
          "observedMean": 4.90269,
          "sd": 1.235676
        },
        {
          "mean": 5,
          "observedMean": 4.886544,
          "sd": 1.239622
        }
      ]
    },
    "stability": {
      "mean": 5,
      "observedMean": 4.797433,
      "sd": 1.27652,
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
          "observedMean": 4.957943,
          "sd": 1.22036
        },
        {
          "mean": 5,
          "observedMean": 4.951168,
          "sd": 1.225042
        },
        {
          "mean": 5,
          "observedMean": 4.940302,
          "sd": 1.227226
        },
        {
          "mean": 5,
          "observedMean": 4.932827,
          "sd": 1.230425
        },
        {
          "mean": 5,
          "observedMean": 4.9255,
          "sd": 1.234927
        },
        {
          "mean": 5,
          "observedMean": 4.920146,
          "sd": 1.23515
        },
        {
          "mean": 5,
          "observedMean": 4.916338,
          "sd": 1.235796
        },
        {
          "mean": 5,
          "observedMean": 4.910932,
          "sd": 1.236299
        },
        {
          "mean": 5,
          "observedMean": 4.905362,
          "sd": 1.23686
        },
        {
          "mean": 5,
          "observedMean": 4.897908,
          "sd": 1.243774
        },
        {
          "mean": 5,
          "observedMean": 4.892181,
          "sd": 1.246398
        },
        {
          "mean": 5,
          "observedMean": 4.868227,
          "sd": 1.253982
        },
        {
          "mean": 5,
          "observedMean": 4.850804,
          "sd": 1.257448
        },
        {
          "mean": 5,
          "observedMean": 4.835276,
          "sd": 1.262672
        },
        {
          "mean": 5,
          "observedMean": 4.818145,
          "sd": 1.270088
        }
      ]
    }
  },
  "height": {
    "male": {
      "mean": 69.205127,
      "sd": 3.348847,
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
          "mean": 40.172931,
          "sd": 1.6603
        },
        {
          "mean": 42.786524,
          "sd": 1.801485
        },
        {
          "mean": 45.318669,
          "sd": 1.942829
        },
        {
          "mean": 47.803703,
          "sd": 2.086052
        },
        {
          "mean": 50.18558,
          "sd": 2.220846
        },
        {
          "mean": 52.396384,
          "sd": 2.357214
        },
        {
          "mean": 54.404096,
          "sd": 2.480319
        },
        {
          "mean": 56.354198,
          "sd": 2.630406
        },
        {
          "mean": 58.577137,
          "sd": 2.839474
        },
        {
          "mean": 61.340142,
          "sd": 3.122946
        },
        {
          "mean": 64.246317,
          "sd": 3.337743
        },
        {
          "mean": 66.662935,
          "sd": 3.410389
        },
        {
          "mean": 68.271156,
          "sd": 3.383236
        },
        {
          "mean": 69.030208,
          "sd": 3.354053
        }
      ]
    },
    "female": {
      "mean": 64.101618,
      "sd": 3.056098,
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
          "mean": 39.661398,
          "sd": 1.64921
        },
        {
          "mean": 42.375269,
          "sd": 1.793956
        },
        {
          "mean": 45.135091,
          "sd": 1.947505
        },
        {
          "mean": 47.792569,
          "sd": 2.100125
        },
        {
          "mean": 50.185068,
          "sd": 2.237036
        },
        {
          "mean": 52.289874,
          "sd": 2.363496
        },
        {
          "mean": 54.323134,
          "sd": 2.515435
        },
        {
          "mean": 56.731077,
          "sd": 2.740898
        },
        {
          "mean": 59.482615,
          "sd": 2.976039
        },
        {
          "mean": 61.833524,
          "sd": 3.083572
        },
        {
          "mean": 63.312837,
          "sd": 3.078764
        },
        {
          "mean": 63.9568,
          "sd": 3.053888
        },
        {
          "mean": 64.093704,
          "sd": 3.052903
        },
        {
          "mean": 64.101618,
          "sd": 3.056098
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
      "mean": 4.977549,
      "sd": 1.981771
    },
    {
      "mean": 4.993716,
      "sd": 1.961285
    },
    {
      "mean": 5.017202,
      "sd": 1.940393
    },
    {
      "mean": 5.035985,
      "sd": 1.921219
    },
    {
      "mean": 5.054025,
      "sd": 1.902955
    },
    {
      "mean": 5.071313,
      "sd": 1.878311
    },
    {
      "mean": 5.091308,
      "sd": 1.852617
    },
    {
      "mean": 5.11366,
      "sd": 1.827731
    },
    {
      "mean": 5.13707,
      "sd": 1.808309
    },
    {
      "mean": 5.157691,
      "sd": 1.782077
    },
    {
      "mean": 5.172665,
      "sd": 1.761982
    },
    {
      "mean": 5.191324,
      "sd": 1.744773
    },
    {
      "mean": 5.211428,
      "sd": 1.727686
    },
    {
      "mean": 5.232038,
      "sd": 1.707827
    },
    {
      "mean": 5.251024,
      "sd": 1.688245
    },
    {
      "mean": 5.265967,
      "sd": 1.668392
    },
    {
      "mean": 5.278855,
      "sd": 1.6533
    }
  ]
};
