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
      "observedMean": 4.647591,
      "sd": 1.279195,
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
          "observedMean": 5.076984,
          "sd": 1.202781
        },
        {
          "mean": 5,
          "observedMean": 5.040543,
          "sd": 1.206004
        },
        {
          "mean": 5,
          "observedMean": 5.004197,
          "sd": 1.211118
        },
        {
          "mean": 5,
          "observedMean": 4.971018,
          "sd": 1.212618
        },
        {
          "mean": 5,
          "observedMean": 4.93595,
          "sd": 1.216523
        },
        {
          "mean": 5,
          "observedMean": 4.904312,
          "sd": 1.220273
        },
        {
          "mean": 5,
          "observedMean": 4.874545,
          "sd": 1.223949
        },
        {
          "mean": 5,
          "observedMean": 4.847946,
          "sd": 1.230137
        },
        {
          "mean": 5,
          "observedMean": 4.811208,
          "sd": 1.2374
        },
        {
          "mean": 5,
          "observedMean": 4.775389,
          "sd": 1.247063
        },
        {
          "mean": 5,
          "observedMean": 4.738426,
          "sd": 1.260295
        },
        {
          "mean": 5,
          "observedMean": 4.695932,
          "sd": 1.270191
        }
      ]
    },
    "strength": {
      "mean": 5,
      "observedMean": 3.957774,
      "sd": 1.238095,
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
          "observedMean": 5.025736,
          "sd": 1.227453
        },
        {
          "mean": 5,
          "observedMean": 5.019177,
          "sd": 1.232052
        },
        {
          "mean": 5,
          "observedMean": 5.01796,
          "sd": 1.241267
        },
        {
          "mean": 5,
          "observedMean": 4.93232,
          "sd": 1.238396
        },
        {
          "mean": 5,
          "observedMean": 4.843457,
          "sd": 1.237934
        },
        {
          "mean": 5,
          "observedMean": 4.760253,
          "sd": 1.237418
        },
        {
          "mean": 5,
          "observedMean": 4.676108,
          "sd": 1.238558
        },
        {
          "mean": 5,
          "observedMean": 4.591514,
          "sd": 1.23991
        },
        {
          "mean": 5,
          "observedMean": 4.509901,
          "sd": 1.240278
        },
        {
          "mean": 5,
          "observedMean": 4.427633,
          "sd": 1.239832
        },
        {
          "mean": 5,
          "observedMean": 4.346514,
          "sd": 1.240149
        },
        {
          "mean": 5,
          "observedMean": 4.267071,
          "sd": 1.238134
        },
        {
          "mean": 5,
          "observedMean": 4.190463,
          "sd": 1.238765
        },
        {
          "mean": 5,
          "observedMean": 4.113672,
          "sd": 1.240292
        },
        {
          "mean": 5,
          "observedMean": 4.035318,
          "sd": 1.237529
        }
      ]
    },
    "attractiveness": {
      "mean": 5,
      "observedMean": 5.021863,
      "sd": 1.220133,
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
          "observedMean": 4.954417,
          "sd": 1.186797
        },
        {
          "mean": 5,
          "observedMean": 4.964286,
          "sd": 1.189544
        },
        {
          "mean": 5,
          "observedMean": 4.975432,
          "sd": 1.192066
        },
        {
          "mean": 5,
          "observedMean": 4.985844,
          "sd": 1.196484
        },
        {
          "mean": 5,
          "observedMean": 4.998471,
          "sd": 1.200996
        }
      ]
    },
    "social": {
      "mean": 5,
      "observedMean": 4.314546,
      "sd": 1.365444,
      "ages": [
        {
          "mean": 5,
          "observedMean": 5.03477,
          "sd": 1.221236
        },
        {
          "mean": 5,
          "observedMean": 5.046774,
          "sd": 1.219555
        },
        {
          "mean": 5,
          "observedMean": 5.062833,
          "sd": 1.217205
        },
        {
          "mean": 5,
          "observedMean": 5.07962,
          "sd": 1.217708
        },
        {
          "mean": 5,
          "observedMean": 5.083425,
          "sd": 1.218454
        },
        {
          "mean": 5,
          "observedMean": 5.083425,
          "sd": 1.223481
        },
        {
          "mean": 5,
          "observedMean": 5.016172,
          "sd": 1.224766
        },
        {
          "mean": 5,
          "observedMean": 4.952046,
          "sd": 1.230134
        },
        {
          "mean": 5,
          "observedMean": 4.893502,
          "sd": 1.24279
        },
        {
          "mean": 5,
          "observedMean": 4.836538,
          "sd": 1.255873
        },
        {
          "mean": 5,
          "observedMean": 4.770311,
          "sd": 1.259575
        },
        {
          "mean": 5,
          "observedMean": 4.709196,
          "sd": 1.266405
        },
        {
          "mean": 5,
          "observedMean": 4.654949,
          "sd": 1.278531
        },
        {
          "mean": 5,
          "observedMean": 4.595376,
          "sd": 1.287041
        },
        {
          "mean": 5,
          "observedMean": 4.510013,
          "sd": 1.304162
        },
        {
          "mean": 5,
          "observedMean": 4.444948,
          "sd": 1.315454
        },
        {
          "mean": 5,
          "observedMean": 4.390666,
          "sd": 1.337103
        },
        {
          "mean": 5,
          "observedMean": 4.342475,
          "sd": 1.348374
        }
      ]
    },
    "creativity": {
      "mean": 5,
      "observedMean": 4.79467,
      "sd": 1.250485,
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
          "observedMean": 5.041584,
          "sd": 1.200779
        },
        {
          "mean": 5,
          "observedMean": 5.01595,
          "sd": 1.202541
        },
        {
          "mean": 5,
          "observedMean": 4.996662,
          "sd": 1.2021
        },
        {
          "mean": 5,
          "observedMean": 4.980771,
          "sd": 1.205917
        },
        {
          "mean": 5,
          "observedMean": 4.968153,
          "sd": 1.207555
        },
        {
          "mean": 5,
          "observedMean": 4.960298,
          "sd": 1.212991
        },
        {
          "mean": 5,
          "observedMean": 4.923364,
          "sd": 1.214789
        },
        {
          "mean": 5,
          "observedMean": 4.90716,
          "sd": 1.216722
        },
        {
          "mean": 5,
          "observedMean": 4.898166,
          "sd": 1.225619
        },
        {
          "mean": 5,
          "observedMean": 4.864091,
          "sd": 1.235836
        },
        {
          "mean": 5,
          "observedMean": 4.851246,
          "sd": 1.238898
        },
        {
          "mean": 5,
          "observedMean": 4.835869,
          "sd": 1.240742
        },
        {
          "mean": 5,
          "observedMean": 4.819711,
          "sd": 1.248836
        }
      ]
    },
    "health": {
      "mean": 5,
      "observedMean": 4.85315,
      "sd": 1.26067,
      "ages": [
        {
          "mean": 5,
          "observedMean": 4.982348,
          "sd": 1.228623
        },
        {
          "mean": 5,
          "observedMean": 4.969772,
          "sd": 1.22791
        },
        {
          "mean": 5,
          "observedMean": 4.957023,
          "sd": 1.2257
        },
        {
          "mean": 5,
          "observedMean": 4.951504,
          "sd": 1.21982
        },
        {
          "mean": 5,
          "observedMean": 4.959804,
          "sd": 1.219107
        },
        {
          "mean": 5,
          "observedMean": 4.973737,
          "sd": 1.217946
        },
        {
          "mean": 5,
          "observedMean": 4.969972,
          "sd": 1.218481
        },
        {
          "mean": 5,
          "observedMean": 4.9673,
          "sd": 1.219298
        },
        {
          "mean": 5,
          "observedMean": 4.967059,
          "sd": 1.215857
        },
        {
          "mean": 5,
          "observedMean": 4.964152,
          "sd": 1.218515
        },
        {
          "mean": 5,
          "observedMean": 4.961143,
          "sd": 1.220337
        },
        {
          "mean": 5,
          "observedMean": 4.958528,
          "sd": 1.222631
        },
        {
          "mean": 5,
          "observedMean": 4.956421,
          "sd": 1.222408
        },
        {
          "mean": 5,
          "observedMean": 4.954559,
          "sd": 1.226081
        },
        {
          "mean": 5,
          "observedMean": 4.935511,
          "sd": 1.22854
        },
        {
          "mean": 5,
          "observedMean": 4.917298,
          "sd": 1.237431
        },
        {
          "mean": 5,
          "observedMean": 4.89573,
          "sd": 1.244377
        },
        {
          "mean": 5,
          "observedMean": 4.878423,
          "sd": 1.253285
        }
      ]
    },
    "stability": {
      "mean": 5,
      "observedMean": 4.642906,
      "sd": 1.296317,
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
          "observedMean": 4.844557,
          "sd": 1.248562
        },
        {
          "mean": 5,
          "observedMean": 4.829605,
          "sd": 1.25302
        },
        {
          "mean": 5,
          "observedMean": 4.815922,
          "sd": 1.254873
        },
        {
          "mean": 5,
          "observedMean": 4.762438,
          "sd": 1.266548
        },
        {
          "mean": 5,
          "observedMean": 4.729838,
          "sd": 1.274803
        },
        {
          "mean": 5,
          "observedMean": 4.700773,
          "sd": 1.284355
        },
        {
          "mean": 5,
          "observedMean": 4.671205,
          "sd": 1.29238
        }
      ]
    }
  },
  "height": {
    "male": {
      "mean": 69.201824,
      "sd": 3.29365,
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
          "mean": 45.314144,
          "sd": 1.913003
        },
        {
          "mean": 47.807874,
          "sd": 2.048175
        },
        {
          "mean": 50.186496,
          "sd": 2.190461
        },
        {
          "mean": 52.38436,
          "sd": 2.31137
        },
        {
          "mean": 54.388826,
          "sd": 2.435504
        },
        {
          "mean": 56.337929,
          "sd": 2.580253
        },
        {
          "mean": 58.573575,
          "sd": 2.794535
        },
        {
          "mean": 61.32806,
          "sd": 3.07323
        },
        {
          "mean": 64.241151,
          "sd": 3.285621
        },
        {
          "mean": 66.651973,
          "sd": 3.362775
        },
        {
          "mean": 68.26367,
          "sd": 3.334718
        },
        {
          "mean": 69.026546,
          "sd": 3.308806
        }
      ]
    },
    "female": {
      "mean": 64.10501,
      "sd": 3.052485,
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
          "mean": 54.314737,
          "sd": 2.503863
        },
        {
          "mean": 56.727671,
          "sd": 2.722732
        },
        {
          "mean": 59.493502,
          "sd": 2.975927
        },
        {
          "mean": 61.834007,
          "sd": 3.081645
        },
        {
          "mean": 63.313657,
          "sd": 3.069151
        },
        {
          "mean": 63.960126,
          "sd": 3.048295
        },
        {
          "mean": 64.098532,
          "sd": 3.047708
        },
        {
          "mean": 64.105897,
          "sd": 3.051097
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
      "sd": 1.870796
    },
    {
      "mean": 5.104441,
      "sd": 1.852013
    },
    {
      "mean": 5.123335,
      "sd": 1.830918
    },
    {
      "mean": 5.141305,
      "sd": 1.806329
    },
    {
      "mean": 5.161397,
      "sd": 1.789152
    },
    {
      "mean": 5.179476,
      "sd": 1.763058
    },
    {
      "mean": 5.203641,
      "sd": 1.740516
    },
    {
      "mean": 5.219893,
      "sd": 1.72152
    },
    {
      "mean": 5.238669,
      "sd": 1.70642
    },
    {
      "mean": 5.262493,
      "sd": 1.690489
    },
    {
      "mean": 5.28091,
      "sd": 1.679056
    },
    {
      "mean": 5.295263,
      "sd": 1.662927
    }
  ]
};
