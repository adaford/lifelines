// Generated from seeded game lives; no real-world percentile tables.
// See calibration.reproduce below. Ages contain current same-age peer ratings;
// top-level stat and height moments describe age 18.
export const PERCENTILE_REFERENCE = {
  "calibration": {
    "samplesPerSex": 2000,
    "seedStart": 200001,
    "survivors": {
      "male": 1968,
      "female": 1972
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
      3983,
      3981,
      3975,
      3974,
      3971,
      3965,
      3963,
      3958,
      3957,
      3956,
      3954,
      3954,
      3953,
      3950,
      3949,
      3946,
      3943,
      3940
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
      "observedMean": 4.644327,
      "sd": 1.276293,
      "ages": [
        {
          "mean": 5,
          "observedMean": 5.012788,
          "sd": 1.202018
        },
        {
          "mean": 5,
          "observedMean": 5.036302,
          "sd": 1.200502
        },
        {
          "mean": 5,
          "observedMean": 5.063384,
          "sd": 1.201327
        },
        {
          "mean": 5,
          "observedMean": 5.087384,
          "sd": 1.200491
        },
        {
          "mean": 5,
          "observedMean": 5.102786,
          "sd": 1.199401
        },
        {
          "mean": 5,
          "observedMean": 5.117479,
          "sd": 1.203951
        },
        {
          "mean": 5,
          "observedMean": 5.076515,
          "sd": 1.203319
        },
        {
          "mean": 5,
          "observedMean": 5.039399,
          "sd": 1.20596
        },
        {
          "mean": 5,
          "observedMean": 5.003229,
          "sd": 1.210937
        },
        {
          "mean": 5,
          "observedMean": 4.969436,
          "sd": 1.211633
        },
        {
          "mean": 5,
          "observedMean": 4.933597,
          "sd": 1.215178
        },
        {
          "mean": 5,
          "observedMean": 4.901995,
          "sd": 1.219067
        },
        {
          "mean": 5,
          "observedMean": 4.87175,
          "sd": 1.22221
        },
        {
          "mean": 5,
          "observedMean": 4.844984,
          "sd": 1.228537
        },
        {
          "mean": 5,
          "observedMean": 4.808473,
          "sd": 1.235969
        },
        {
          "mean": 5,
          "observedMean": 4.772801,
          "sd": 1.246163
        },
        {
          "mean": 5,
          "observedMean": 4.736252,
          "sd": 1.259425
        },
        {
          "mean": 5,
          "observedMean": 4.693708,
          "sd": 1.268061
        }
      ]
    },
    "strength": {
      "mean": 5,
      "observedMean": 3.95583,
      "sd": 1.234673,
      "ages": [
        {
          "mean": 5,
          "observedMean": 5.024728,
          "sd": 1.221049
        },
        {
          "mean": 5,
          "observedMean": 5.028973,
          "sd": 1.222715
        },
        {
          "mean": 5,
          "observedMean": 5.031095,
          "sd": 1.222841
        },
        {
          "mean": 5,
          "observedMean": 5.024684,
          "sd": 1.224924
        },
        {
          "mean": 5,
          "observedMean": 5.018105,
          "sd": 1.229507
        },
        {
          "mean": 5,
          "observedMean": 5.016817,
          "sd": 1.238465
        },
        {
          "mean": 5,
          "observedMean": 4.93114,
          "sd": 1.235556
        },
        {
          "mean": 5,
          "observedMean": 4.842352,
          "sd": 1.234998
        },
        {
          "mean": 5,
          "observedMean": 4.758946,
          "sd": 1.234493
        },
        {
          "mean": 5,
          "observedMean": 4.674799,
          "sd": 1.235515
        },
        {
          "mean": 5,
          "observedMean": 4.590111,
          "sd": 1.236931
        },
        {
          "mean": 5,
          "observedMean": 4.50849,
          "sd": 1.23709
        },
        {
          "mean": 5,
          "observedMean": 4.426201,
          "sd": 1.236455
        },
        {
          "mean": 5,
          "observedMean": 4.345006,
          "sd": 1.236924
        },
        {
          "mean": 5,
          "observedMean": 4.265311,
          "sd": 1.234635
        },
        {
          "mean": 5,
          "observedMean": 4.188898,
          "sd": 1.235387
        },
        {
          "mean": 5,
          "observedMean": 4.11185,
          "sd": 1.237057
        },
        {
          "mean": 5,
          "observedMean": 4.033343,
          "sd": 1.234352
        }
      ]
    },
    "attractiveness": {
      "mean": 5,
      "observedMean": 5.020802,
      "sd": 1.217364,
      "ages": [
        {
          "mean": 5,
          "observedMean": 5.010678,
          "sd": 1.175723
        },
        {
          "mean": 5,
          "observedMean": 5.012267,
          "sd": 1.174851
        },
        {
          "mean": 5,
          "observedMean": 5.012108,
          "sd": 1.174687
        },
        {
          "mean": 5,
          "observedMean": 5.008747,
          "sd": 1.173917
        },
        {
          "mean": 5,
          "observedMean": 5.00236,
          "sd": 1.174146
        },
        {
          "mean": 5,
          "observedMean": 4.994576,
          "sd": 1.175482
        },
        {
          "mean": 5,
          "observedMean": 4.987473,
          "sd": 1.1775
        },
        {
          "mean": 5,
          "observedMean": 4.982339,
          "sd": 1.177526
        },
        {
          "mean": 5,
          "observedMean": 4.977034,
          "sd": 1.178789
        },
        {
          "mean": 5,
          "observedMean": 4.972694,
          "sd": 1.178782
        },
        {
          "mean": 5,
          "observedMean": 4.966332,
          "sd": 1.179395
        },
        {
          "mean": 5,
          "observedMean": 4.959115,
          "sd": 1.179869
        },
        {
          "mean": 5,
          "observedMean": 4.956882,
          "sd": 1.181977
        },
        {
          "mean": 5,
          "observedMean": 4.953711,
          "sd": 1.185057
        },
        {
          "mean": 5,
          "observedMean": 4.963785,
          "sd": 1.187766
        },
        {
          "mean": 5,
          "observedMean": 4.975566,
          "sd": 1.190447
        },
        {
          "mean": 5,
          "observedMean": 4.985588,
          "sd": 1.193786
        },
        {
          "mean": 5,
          "observedMean": 4.997692,
          "sd": 1.19788
        }
      ]
    },
    "social": {
      "mean": 5,
      "observedMean": 4.292629,
      "sd": 1.355209,
      "ages": [
        {
          "mean": 5,
          "observedMean": 5.033873,
          "sd": 1.218479
        },
        {
          "mean": 5,
          "observedMean": 5.045679,
          "sd": 1.216238
        },
        {
          "mean": 5,
          "observedMean": 5.061655,
          "sd": 1.213834
        },
        {
          "mean": 5,
          "observedMean": 5.078176,
          "sd": 1.214095
        },
        {
          "mean": 5,
          "observedMean": 5.081613,
          "sd": 1.214492
        },
        {
          "mean": 5,
          "observedMean": 5.080972,
          "sd": 1.218971
        },
        {
          "mean": 5,
          "observedMean": 5.013327,
          "sd": 1.219898
        },
        {
          "mean": 5,
          "observedMean": 4.949029,
          "sd": 1.22531
        },
        {
          "mean": 5,
          "observedMean": 4.890045,
          "sd": 1.237813
        },
        {
          "mean": 5,
          "observedMean": 4.832231,
          "sd": 1.250657
        },
        {
          "mean": 5,
          "observedMean": 4.765172,
          "sd": 1.254358
        },
        {
          "mean": 5,
          "observedMean": 4.702828,
          "sd": 1.260314
        },
        {
          "mean": 5,
          "observedMean": 4.648485,
          "sd": 1.272759
        },
        {
          "mean": 5,
          "observedMean": 4.587774,
          "sd": 1.281753
        },
        {
          "mean": 5,
          "observedMean": 4.501134,
          "sd": 1.29892
        },
        {
          "mean": 5,
          "observedMean": 4.435072,
          "sd": 1.310362
        },
        {
          "mean": 5,
          "observedMean": 4.38002,
          "sd": 1.330589
        },
        {
          "mean": 5,
          "observedMean": 4.330223,
          "sd": 1.340626
        }
      ]
    },
    "creativity": {
      "mean": 5,
      "observedMean": 4.789028,
      "sd": 1.244664,
      "ages": [
        {
          "mean": 5,
          "observedMean": 4.991567,
          "sd": 1.193743
        },
        {
          "mean": 5,
          "observedMean": 5.003083,
          "sd": 1.194255
        },
        {
          "mean": 5,
          "observedMean": 5.016559,
          "sd": 1.192499
        },
        {
          "mean": 5,
          "observedMean": 5.023623,
          "sd": 1.192597
        },
        {
          "mean": 5,
          "observedMean": 5.035045,
          "sd": 1.195319
        },
        {
          "mean": 5,
          "observedMean": 5.040781,
          "sd": 1.198865
        },
        {
          "mean": 5,
          "observedMean": 5.014651,
          "sd": 1.20023
        },
        {
          "mean": 5,
          "observedMean": 4.995059,
          "sd": 1.199574
        },
        {
          "mean": 5,
          "observedMean": 4.97854,
          "sd": 1.203413
        },
        {
          "mean": 5,
          "observedMean": 4.965583,
          "sd": 1.204125
        },
        {
          "mean": 5,
          "observedMean": 4.957278,
          "sd": 1.208688
        },
        {
          "mean": 5,
          "observedMean": 4.920248,
          "sd": 1.211166
        },
        {
          "mean": 5,
          "observedMean": 4.903366,
          "sd": 1.213034
        },
        {
          "mean": 5,
          "observedMean": 4.893977,
          "sd": 1.221463
        },
        {
          "mean": 5,
          "observedMean": 4.859129,
          "sd": 1.231281
        },
        {
          "mean": 5,
          "observedMean": 4.846027,
          "sd": 1.234736
        },
        {
          "mean": 5,
          "observedMean": 4.829871,
          "sd": 1.23537
        },
        {
          "mean": 5,
          "observedMean": 4.813731,
          "sd": 1.243475
        }
      ]
    },
    "health": {
      "mean": 5,
      "observedMean": 4.850807,
      "sd": 1.256101,
      "ages": [
        {
          "mean": 5,
          "observedMean": 4.98157,
          "sd": 1.226272
        },
        {
          "mean": 5,
          "observedMean": 4.96894,
          "sd": 1.225371
        },
        {
          "mean": 5,
          "observedMean": 4.956164,
          "sd": 1.223072
        },
        {
          "mean": 5,
          "observedMean": 4.950576,
          "sd": 1.217161
        },
        {
          "mean": 5,
          "observedMean": 4.958782,
          "sd": 1.216309
        },
        {
          "mean": 5,
          "observedMean": 4.972697,
          "sd": 1.2151
        },
        {
          "mean": 5,
          "observedMean": 4.968926,
          "sd": 1.215614
        },
        {
          "mean": 5,
          "observedMean": 4.966079,
          "sd": 1.21634
        },
        {
          "mean": 5,
          "observedMean": 4.96572,
          "sd": 1.212914
        },
        {
          "mean": 5,
          "observedMean": 4.962686,
          "sd": 1.215593
        },
        {
          "mean": 5,
          "observedMean": 4.959512,
          "sd": 1.217397
        },
        {
          "mean": 5,
          "observedMean": 4.95674,
          "sd": 1.219437
        },
        {
          "mean": 5,
          "observedMean": 4.954613,
          "sd": 1.219172
        },
        {
          "mean": 5,
          "observedMean": 4.952555,
          "sd": 1.222892
        },
        {
          "mean": 5,
          "observedMean": 4.933192,
          "sd": 1.225104
        },
        {
          "mean": 5,
          "observedMean": 4.914247,
          "sd": 1.23384
        },
        {
          "mean": 5,
          "observedMean": 4.892552,
          "sd": 1.240947
        },
        {
          "mean": 5,
          "observedMean": 4.875412,
          "sd": 1.249597
        }
      ]
    },
    "stability": {
      "mean": 5,
      "observedMean": 4.641581,
      "sd": 1.294331,
      "ages": [
        {
          "mean": 5,
          "observedMean": 5.0174,
          "sd": 1.204625
        },
        {
          "mean": 5,
          "observedMean": 5.005539,
          "sd": 1.204779
        },
        {
          "mean": 5,
          "observedMean": 4.989573,
          "sd": 1.202888
        },
        {
          "mean": 5,
          "observedMean": 4.967821,
          "sd": 1.205905
        },
        {
          "mean": 5,
          "observedMean": 4.959728,
          "sd": 1.207658
        },
        {
          "mean": 5,
          "observedMean": 4.94929,
          "sd": 1.209278
        },
        {
          "mean": 5,
          "observedMean": 4.939463,
          "sd": 1.215848
        },
        {
          "mean": 5,
          "observedMean": 4.928607,
          "sd": 1.219379
        },
        {
          "mean": 5,
          "observedMean": 4.916531,
          "sd": 1.220347
        },
        {
          "mean": 5,
          "observedMean": 4.897245,
          "sd": 1.231078
        },
        {
          "mean": 5,
          "observedMean": 4.877578,
          "sd": 1.23644
        },
        {
          "mean": 5,
          "observedMean": 4.843655,
          "sd": 1.246498
        },
        {
          "mean": 5,
          "observedMean": 4.829145,
          "sd": 1.251137
        },
        {
          "mean": 5,
          "observedMean": 4.815282,
          "sd": 1.253088
        },
        {
          "mean": 5,
          "observedMean": 4.761666,
          "sd": 1.264277
        },
        {
          "mean": 5,
          "observedMean": 4.727442,
          "sd": 1.27251
        },
        {
          "mean": 5,
          "observedMean": 4.698474,
          "sd": 1.282498
        },
        {
          "mean": 5,
          "observedMean": 4.669442,
          "sd": 1.290398
        }
      ]
    }
  },
  "height": {
    "male": {
      "mean": 69.203374,
      "sd": 3.293088,
      "ages": [
        {
          "mean": 19.64866,
          "sd": 0.762276
        },
        {
          "mean": 29.800608,
          "sd": 1.137515
        },
        {
          "mean": 33.993556,
          "sd": 1.341979
        },
        {
          "mean": 37.319042,
          "sd": 1.495467
        },
        {
          "mean": 40.164266,
          "sd": 1.639022
        },
        {
          "mean": 42.77608,
          "sd": 1.775646
        },
        {
          "mean": 45.313993,
          "sd": 1.91309
        },
        {
          "mean": 47.807929,
          "sd": 2.048141
        },
        {
          "mean": 50.186345,
          "sd": 2.190638
        },
        {
          "mean": 52.383606,
          "sd": 2.311934
        },
        {
          "mean": 54.388381,
          "sd": 2.436226
        },
        {
          "mean": 56.337858,
          "sd": 2.580464
        },
        {
          "mean": 58.573337,
          "sd": 2.794698
        },
        {
          "mean": 61.328313,
          "sd": 3.073198
        },
        {
          "mean": 64.241348,
          "sd": 3.285635
        },
        {
          "mean": 66.652992,
          "sd": 3.362717
        },
        {
          "mean": 68.265472,
          "sd": 3.334439
        },
        {
          "mean": 69.028019,
          "sd": 3.308628
        }
      ]
    },
    "female": {
      "mean": 64.103499,
      "sd": 3.050605,
      "ages": [
        {
          "mean": 19.35754,
          "sd": 0.750954
        },
        {
          "mean": 29.150311,
          "sd": 1.126363
        },
        {
          "mean": 33.450587,
          "sd": 1.329811
        },
        {
          "mean": 36.963308,
          "sd": 1.516932
        },
        {
          "mean": 39.642466,
          "sd": 1.656678
        },
        {
          "mean": 42.354429,
          "sd": 1.797694
        },
        {
          "mean": 45.114234,
          "sd": 1.941631
        },
        {
          "mean": 47.768099,
          "sd": 2.091876
        },
        {
          "mean": 50.160828,
          "sd": 2.222521
        },
        {
          "mean": 52.273187,
          "sd": 2.353553
        },
        {
          "mean": 54.314051,
          "sd": 2.503564
        },
        {
          "mean": 56.726589,
          "sd": 2.722198
        },
        {
          "mean": 59.492304,
          "sd": 2.974944
        },
        {
          "mean": 61.832415,
          "sd": 3.0805
        },
        {
          "mean": 63.312251,
          "sd": 3.067057
        },
        {
          "mean": 63.958523,
          "sd": 3.046514
        },
        {
          "mean": 64.097024,
          "sd": 3.045826
        },
        {
          "mean": 64.104387,
          "sd": 3.049219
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
      "mean": 4.988238,
      "sd": 1.97774
    },
    {
      "mean": 5.010584,
      "sd": 1.955729
    },
    {
      "mean": 5.029304,
      "sd": 1.936375
    },
    {
      "mean": 5.049943,
      "sd": 1.913326
    },
    {
      "mean": 5.069619,
      "sd": 1.892902
    },
    {
      "mean": 5.085963,
      "sd": 1.870795
    },
    {
      "mean": 5.104531,
      "sd": 1.852023
    },
    {
      "mean": 5.123258,
      "sd": 1.831003
    },
    {
      "mean": 5.141326,
      "sd": 1.806427
    },
    {
      "mean": 5.16093,
      "sd": 1.788724
    },
    {
      "mean": 5.178914,
      "sd": 1.762542
    },
    {
      "mean": 5.20279,
      "sd": 1.740231
    },
    {
      "mean": 5.219074,
      "sd": 1.721654
    },
    {
      "mean": 5.237681,
      "sd": 1.706298
    },
    {
      "mean": 5.261672,
      "sd": 1.690138
    },
    {
      "mean": 5.280507,
      "sd": 1.679113
    },
    {
      "mean": 5.294214,
      "sd": 1.662688
    }
  ]
};
