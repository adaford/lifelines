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
      "observedMean": 4.646701,
      "sd": 1.277823,
      "ages": [
        {
          "mean": 5,
          "observedMean": 5.013243,
          "sd": 1.20334
        },
        {
          "mean": 5,
          "observedMean": 5.036769,
          "sd": 1.201853
        },
        {
          "mean": 5,
          "observedMean": 5.063931,
          "sd": 1.202983
        },
        {
          "mean": 5,
          "observedMean": 5.088018,
          "sd": 1.202303
        },
        {
          "mean": 5,
          "observedMean": 5.103538,
          "sd": 1.201299
        },
        {
          "mean": 5,
          "observedMean": 5.117487,
          "sd": 1.203431
        },
        {
          "mean": 5,
          "observedMean": 5.076946,
          "sd": 1.202699
        },
        {
          "mean": 5,
          "observedMean": 5.040439,
          "sd": 1.205748
        },
        {
          "mean": 5,
          "observedMean": 5.004128,
          "sd": 1.211099
        },
        {
          "mean": 5,
          "observedMean": 4.970561,
          "sd": 1.211744
        },
        {
          "mean": 5,
          "observedMean": 4.935298,
          "sd": 1.21561
        },
        {
          "mean": 5,
          "observedMean": 4.903695,
          "sd": 1.219635
        },
        {
          "mean": 5,
          "observedMean": 4.873867,
          "sd": 1.22312
        },
        {
          "mean": 5,
          "observedMean": 4.847141,
          "sd": 1.229325
        },
        {
          "mean": 5,
          "observedMean": 4.810471,
          "sd": 1.236499
        },
        {
          "mean": 5,
          "observedMean": 4.77469,
          "sd": 1.24636
        },
        {
          "mean": 5,
          "observedMean": 4.737661,
          "sd": 1.259485
        },
        {
          "mean": 5,
          "observedMean": 4.69493,
          "sd": 1.268691
        }
      ]
    },
    "strength": {
      "mean": 5,
      "observedMean": 3.956571,
      "sd": 1.234921,
      "ages": [
        {
          "mean": 5,
          "observedMean": 5.025425,
          "sd": 1.223054
        },
        {
          "mean": 5,
          "observedMean": 5.029741,
          "sd": 1.224783
        },
        {
          "mean": 5,
          "observedMean": 5.031864,
          "sd": 1.225009
        },
        {
          "mean": 5,
          "observedMean": 5.025703,
          "sd": 1.227395
        },
        {
          "mean": 5,
          "observedMean": 5.019177,
          "sd": 1.232052
        },
        {
          "mean": 5,
          "observedMean": 5.017003,
          "sd": 1.238688
        },
        {
          "mean": 5,
          "observedMean": 4.931324,
          "sd": 1.235798
        },
        {
          "mean": 5,
          "observedMean": 4.842465,
          "sd": 1.235331
        },
        {
          "mean": 5,
          "observedMean": 4.759384,
          "sd": 1.234884
        },
        {
          "mean": 5,
          "observedMean": 4.675239,
          "sd": 1.23602
        },
        {
          "mean": 5,
          "observedMean": 4.590619,
          "sd": 1.2373
        },
        {
          "mean": 5,
          "observedMean": 4.509001,
          "sd": 1.237679
        },
        {
          "mean": 5,
          "observedMean": 4.42673,
          "sd": 1.237245
        },
        {
          "mean": 5,
          "observedMean": 4.345649,
          "sd": 1.237605
        },
        {
          "mean": 5,
          "observedMean": 4.266127,
          "sd": 1.235542
        },
        {
          "mean": 5,
          "observedMean": 4.189478,
          "sd": 1.236168
        },
        {
          "mean": 5,
          "observedMean": 4.112587,
          "sd": 1.23742
        },
        {
          "mean": 5,
          "observedMean": 4.034116,
          "sd": 1.234351
        }
      ]
    },
    "attractiveness": {
      "mean": 5,
      "observedMean": 5.011546,
      "sd": 1.20353,
      "ages": [
        {
          "mean": 5,
          "observedMean": 5.010893,
          "sd": 1.176351
        },
        {
          "mean": 5,
          "observedMean": 5.012483,
          "sd": 1.175481
        },
        {
          "mean": 5,
          "observedMean": 5.012324,
          "sd": 1.175318
        },
        {
          "mean": 5,
          "observedMean": 5.008964,
          "sd": 1.174549
        },
        {
          "mean": 5,
          "observedMean": 5.002577,
          "sd": 1.174779
        },
        {
          "mean": 5,
          "observedMean": 4.994792,
          "sd": 1.176117
        },
        {
          "mean": 5,
          "observedMean": 4.98769,
          "sd": 1.178128
        },
        {
          "mean": 5,
          "observedMean": 4.982581,
          "sd": 1.178172
        },
        {
          "mean": 5,
          "observedMean": 4.977276,
          "sd": 1.179423
        },
        {
          "mean": 5,
          "observedMean": 4.972911,
          "sd": 1.179415
        },
        {
          "mean": 5,
          "observedMean": 4.96655,
          "sd": 1.180027
        },
        {
          "mean": 5,
          "observedMean": 4.959307,
          "sd": 1.180473
        },
        {
          "mean": 5,
          "observedMean": 4.95716,
          "sd": 1.183288
        },
        {
          "mean": 5,
          "observedMean": 4.954397,
          "sd": 1.186838
        },
        {
          "mean": 5,
          "observedMean": 4.964266,
          "sd": 1.189585
        },
        {
          "mean": 5,
          "observedMean": 4.975411,
          "sd": 1.192107
        },
        {
          "mean": 5,
          "observedMean": 4.985933,
          "sd": 1.196441
        },
        {
          "mean": 5,
          "observedMean": 4.998534,
          "sd": 1.200967
        }
      ]
    },
    "social": {
      "mean": 5,
      "observedMean": 4.304794,
      "sd": 1.363083,
      "ages": [
        {
          "mean": 5,
          "observedMean": 5.03477,
          "sd": 1.221236
        },
        {
          "mean": 5,
          "observedMean": 5.046673,
          "sd": 1.219208
        },
        {
          "mean": 5,
          "observedMean": 5.062733,
          "sd": 1.216859
        },
        {
          "mean": 5,
          "observedMean": 5.079519,
          "sd": 1.217362
        },
        {
          "mean": 5,
          "observedMean": 5.083299,
          "sd": 1.218026
        },
        {
          "mean": 5,
          "observedMean": 5.083274,
          "sd": 1.222968
        },
        {
          "mean": 5,
          "observedMean": 5.01602,
          "sd": 1.224259
        },
        {
          "mean": 5,
          "observedMean": 4.951855,
          "sd": 1.229678
        },
        {
          "mean": 5,
          "observedMean": 4.893338,
          "sd": 1.242366
        },
        {
          "mean": 5,
          "observedMean": 4.836179,
          "sd": 1.255347
        },
        {
          "mean": 5,
          "observedMean": 4.769906,
          "sd": 1.25901
        },
        {
          "mean": 5,
          "observedMean": 4.709049,
          "sd": 1.265846
        },
        {
          "mean": 5,
          "observedMean": 4.655051,
          "sd": 1.27813
        },
        {
          "mean": 5,
          "observedMean": 4.595072,
          "sd": 1.286371
        },
        {
          "mean": 5,
          "observedMean": 4.509643,
          "sd": 1.303535
        },
        {
          "mean": 5,
          "observedMean": 4.444442,
          "sd": 1.314729
        },
        {
          "mean": 5,
          "observedMean": 4.39001,
          "sd": 1.33651
        },
        {
          "mean": 5,
          "observedMean": 4.341661,
          "sd": 1.347677
        }
      ]
    },
    "creativity": {
      "mean": 5,
      "observedMean": 4.791789,
      "sd": 1.248336,
      "ages": [
        {
          "mean": 5,
          "observedMean": 4.99259,
          "sd": 1.196998
        },
        {
          "mean": 5,
          "observedMean": 5.00413,
          "sd": 1.197573
        },
        {
          "mean": 5,
          "observedMean": 5.017541,
          "sd": 1.195825
        },
        {
          "mean": 5,
          "observedMean": 5.024689,
          "sd": 1.195947
        },
        {
          "mean": 5,
          "observedMean": 5.036301,
          "sd": 1.198799
        },
        {
          "mean": 5,
          "observedMean": 5.041458,
          "sd": 1.200317
        },
        {
          "mean": 5,
          "observedMean": 5.015844,
          "sd": 1.20216
        },
        {
          "mean": 5,
          "observedMean": 4.996533,
          "sd": 1.201628
        },
        {
          "mean": 5,
          "observedMean": 4.980667,
          "sd": 1.205553
        },
        {
          "mean": 5,
          "observedMean": 4.968135,
          "sd": 1.207063
        },
        {
          "mean": 5,
          "observedMean": 4.960321,
          "sd": 1.212428
        },
        {
          "mean": 5,
          "observedMean": 4.923381,
          "sd": 1.214205
        },
        {
          "mean": 5,
          "observedMean": 4.907064,
          "sd": 1.215993
        },
        {
          "mean": 5,
          "observedMean": 4.89807,
          "sd": 1.224933
        },
        {
          "mean": 5,
          "observedMean": 4.863456,
          "sd": 1.234798
        },
        {
          "mean": 5,
          "observedMean": 4.849957,
          "sd": 1.237434
        },
        {
          "mean": 5,
          "observedMean": 4.833943,
          "sd": 1.239163
        },
        {
          "mean": 5,
          "observedMean": 4.817225,
          "sd": 1.246848
        }
      ]
    },
    "health": {
      "mean": 5,
      "observedMean": 4.85266,
      "sd": 1.260512,
      "ages": [
        {
          "mean": 5,
          "observedMean": 4.982348,
          "sd": 1.228623
        },
        {
          "mean": 5,
          "observedMean": 4.969721,
          "sd": 1.227727
        },
        {
          "mean": 5,
          "observedMean": 4.956973,
          "sd": 1.225517
        },
        {
          "mean": 5,
          "observedMean": 4.951454,
          "sd": 1.219635
        },
        {
          "mean": 5,
          "observedMean": 4.959753,
          "sd": 1.218923
        },
        {
          "mean": 5,
          "observedMean": 4.973687,
          "sd": 1.217761
        },
        {
          "mean": 5,
          "observedMean": 4.969922,
          "sd": 1.218296
        },
        {
          "mean": 5,
          "observedMean": 4.967202,
          "sd": 1.219074
        },
        {
          "mean": 5,
          "observedMean": 4.966961,
          "sd": 1.215631
        },
        {
          "mean": 5,
          "observedMean": 4.964003,
          "sd": 1.218299
        },
        {
          "mean": 5,
          "observedMean": 4.960988,
          "sd": 1.220207
        },
        {
          "mean": 5,
          "observedMean": 4.958374,
          "sd": 1.222513
        },
        {
          "mean": 5,
          "observedMean": 4.956267,
          "sd": 1.22229
        },
        {
          "mean": 5,
          "observedMean": 4.954404,
          "sd": 1.225963
        },
        {
          "mean": 5,
          "observedMean": 4.935357,
          "sd": 1.22842
        },
        {
          "mean": 5,
          "observedMean": 4.917144,
          "sd": 1.237322
        },
        {
          "mean": 5,
          "observedMean": 4.895494,
          "sd": 1.244284
        },
        {
          "mean": 5,
          "observedMean": 4.878133,
          "sd": 1.253236
        }
      ]
    },
    "stability": {
      "mean": 5,
      "observedMean": 4.642266,
      "sd": 1.295554,
      "ages": [
        {
          "mean": 5,
          "observedMean": 5.018165,
          "sd": 1.206976
        },
        {
          "mean": 5,
          "observedMean": 5.006397,
          "sd": 1.207375
        },
        {
          "mean": 5,
          "observedMean": 4.990382,
          "sd": 1.205498
        },
        {
          "mean": 5,
          "observedMean": 4.968629,
          "sd": 1.208462
        },
        {
          "mean": 5,
          "observedMean": 4.960491,
          "sd": 1.210209
        },
        {
          "mean": 5,
          "observedMean": 4.950053,
          "sd": 1.211825
        },
        {
          "mean": 5,
          "observedMean": 4.940207,
          "sd": 1.218408
        },
        {
          "mean": 5,
          "observedMean": 4.929124,
          "sd": 1.22188
        },
        {
          "mean": 5,
          "observedMean": 4.916986,
          "sd": 1.222919
        },
        {
          "mean": 5,
          "observedMean": 4.897463,
          "sd": 1.233788
        },
        {
          "mean": 5,
          "observedMean": 4.878617,
          "sd": 1.23827
        },
        {
          "mean": 5,
          "observedMean": 4.844499,
          "sd": 1.248386
        },
        {
          "mean": 5,
          "observedMean": 4.829618,
          "sd": 1.252796
        },
        {
          "mean": 5,
          "observedMean": 4.815935,
          "sd": 1.25465
        },
        {
          "mean": 5,
          "observedMean": 4.762268,
          "sd": 1.266531
        },
        {
          "mean": 5,
          "observedMean": 4.729605,
          "sd": 1.274885
        },
        {
          "mean": 5,
          "observedMean": 4.700499,
          "sd": 1.284504
        },
        {
          "mean": 5,
          "observedMean": 4.670895,
          "sd": 1.292579
        }
      ]
    }
  },
  "height": {
    "male": {
      "mean": 69.202241,
      "sd": 3.293342,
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
          "mean": 40.164271,
          "sd": 1.639023
        },
        {
          "mean": 42.77609,
          "sd": 1.775648
        },
        {
          "mean": 45.314008,
          "sd": 1.91309
        },
        {
          "mean": 47.807843,
          "sd": 2.048194
        },
        {
          "mean": 50.18633,
          "sd": 2.190574
        },
        {
          "mean": 52.384138,
          "sd": 2.311508
        },
        {
          "mean": 54.388669,
          "sd": 2.43559
        },
        {
          "mean": 56.33761,
          "sd": 2.580376
        },
        {
          "mean": 58.573347,
          "sd": 2.7946
        },
        {
          "mean": 61.328034,
          "sd": 3.073234
        },
        {
          "mean": 64.241439,
          "sd": 3.285588
        },
        {
          "mean": 66.652252,
          "sd": 3.362705
        },
        {
          "mean": 68.264091,
          "sd": 3.334537
        },
        {
          "mean": 69.026968,
          "sd": 3.308525
        }
      ]
    },
    "female": {
      "mean": 64.104899,
      "sd": 3.052606,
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
          "mean": 45.114239,
          "sd": 1.941648
        },
        {
          "mean": 47.768195,
          "sd": 2.092415
        },
        {
          "mean": 50.160838,
          "sd": 2.223071
        },
        {
          "mean": 52.273667,
          "sd": 2.35389
        },
        {
          "mean": 54.314732,
          "sd": 2.50387
        },
        {
          "mean": 56.72766,
          "sd": 2.722744
        },
        {
          "mean": 59.493487,
          "sd": 2.975947
        },
        {
          "mean": 61.833982,
          "sd": 3.081677
        },
        {
          "mean": 63.313627,
          "sd": 3.069191
        },
        {
          "mean": 63.960015,
          "sd": 3.048411
        },
        {
          "mean": 64.098421,
          "sd": 3.047829
        },
        {
          "mean": 64.105785,
          "sd": 3.051219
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
      "mean": 5.104441,
      "sd": 1.852012
    },
    {
      "mean": 5.123336,
      "sd": 1.830918
    },
    {
      "mean": 5.141307,
      "sd": 1.806327
    },
    {
      "mean": 5.1614,
      "sd": 1.789149
    },
    {
      "mean": 5.179479,
      "sd": 1.763054
    },
    {
      "mean": 5.203645,
      "sd": 1.740511
    },
    {
      "mean": 5.219898,
      "sd": 1.721514
    },
    {
      "mean": 5.238674,
      "sd": 1.706414
    },
    {
      "mean": 5.262555,
      "sd": 1.690421
    },
    {
      "mean": 5.281115,
      "sd": 1.679087
    },
    {
      "mean": 5.295529,
      "sd": 1.662895
    }
  ]
};
