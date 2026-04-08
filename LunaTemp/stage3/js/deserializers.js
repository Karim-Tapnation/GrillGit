var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i5382 = root || request.c( 'UnityEngine.JointSpring' )
  var i5383 = data
  i5382.spring = i5383[0]
  i5382.damper = i5383[1]
  i5382.targetPosition = i5383[2]
  return i5382
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i5384 = root || request.c( 'UnityEngine.JointMotor' )
  var i5385 = data
  i5384.m_TargetVelocity = i5385[0]
  i5384.m_Force = i5385[1]
  i5384.m_FreeSpin = i5385[2]
  return i5384
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i5386 = root || request.c( 'UnityEngine.JointLimits' )
  var i5387 = data
  i5386.m_Min = i5387[0]
  i5386.m_Max = i5387[1]
  i5386.m_Bounciness = i5387[2]
  i5386.m_BounceMinVelocity = i5387[3]
  i5386.m_ContactDistance = i5387[4]
  i5386.minBounce = i5387[5]
  i5386.maxBounce = i5387[6]
  return i5386
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i5388 = root || request.c( 'UnityEngine.JointDrive' )
  var i5389 = data
  i5388.m_PositionSpring = i5389[0]
  i5388.m_PositionDamper = i5389[1]
  i5388.m_MaximumForce = i5389[2]
  i5388.m_UseAcceleration = i5389[3]
  return i5388
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i5390 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i5391 = data
  i5390.m_Spring = i5391[0]
  i5390.m_Damper = i5391[1]
  return i5390
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i5392 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i5393 = data
  i5392.m_Limit = i5393[0]
  i5392.m_Bounciness = i5393[1]
  i5392.m_ContactDistance = i5393[2]
  return i5392
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i5394 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i5395 = data
  i5394.m_ExtremumSlip = i5395[0]
  i5394.m_ExtremumValue = i5395[1]
  i5394.m_AsymptoteSlip = i5395[2]
  i5394.m_AsymptoteValue = i5395[3]
  i5394.m_Stiffness = i5395[4]
  return i5394
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i5396 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i5397 = data
  i5396.m_LowerAngle = i5397[0]
  i5396.m_UpperAngle = i5397[1]
  return i5396
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i5398 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i5399 = data
  i5398.m_MotorSpeed = i5399[0]
  i5398.m_MaximumMotorTorque = i5399[1]
  return i5398
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i5400 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i5401 = data
  i5400.m_DampingRatio = i5401[0]
  i5400.m_Frequency = i5401[1]
  i5400.m_Angle = i5401[2]
  return i5400
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i5402 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i5403 = data
  i5402.m_LowerTranslation = i5403[0]
  i5402.m_UpperTranslation = i5403[1]
  return i5402
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i5404 = root || new pc.UnityMaterial()
  var i5405 = data
  i5404.name = i5405[0]
  request.r(i5405[1], i5405[2], 0, i5404, 'shader')
  i5404.renderQueue = i5405[3]
  i5404.enableInstancing = !!i5405[4]
  var i5407 = i5405[5]
  var i5406 = []
  for(var i = 0; i < i5407.length; i += 1) {
    i5406.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i5407[i + 0]) );
  }
  i5404.floatParameters = i5406
  var i5409 = i5405[6]
  var i5408 = []
  for(var i = 0; i < i5409.length; i += 1) {
    i5408.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i5409[i + 0]) );
  }
  i5404.colorParameters = i5408
  var i5411 = i5405[7]
  var i5410 = []
  for(var i = 0; i < i5411.length; i += 1) {
    i5410.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i5411[i + 0]) );
  }
  i5404.vectorParameters = i5410
  var i5413 = i5405[8]
  var i5412 = []
  for(var i = 0; i < i5413.length; i += 1) {
    i5412.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i5413[i + 0]) );
  }
  i5404.textureParameters = i5412
  var i5415 = i5405[9]
  var i5414 = []
  for(var i = 0; i < i5415.length; i += 1) {
    i5414.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i5415[i + 0]) );
  }
  i5404.materialFlags = i5414
  return i5404
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i5418 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i5419 = data
  i5418.name = i5419[0]
  i5418.value = i5419[1]
  return i5418
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i5422 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i5423 = data
  i5422.name = i5423[0]
  i5422.value = new pc.Color(i5423[1], i5423[2], i5423[3], i5423[4])
  return i5422
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i5426 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i5427 = data
  i5426.name = i5427[0]
  i5426.value = new pc.Vec4( i5427[1], i5427[2], i5427[3], i5427[4] )
  return i5426
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i5430 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i5431 = data
  i5430.name = i5431[0]
  request.r(i5431[1], i5431[2], 0, i5430, 'value')
  return i5430
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i5434 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i5435 = data
  i5434.name = i5435[0]
  i5434.enabled = !!i5435[1]
  return i5434
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i5436 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i5437 = data
  i5436.name = i5437[0]
  i5436.width = i5437[1]
  i5436.height = i5437[2]
  i5436.mipmapCount = i5437[3]
  i5436.anisoLevel = i5437[4]
  i5436.filterMode = i5437[5]
  i5436.hdr = !!i5437[6]
  i5436.format = i5437[7]
  i5436.wrapMode = i5437[8]
  i5436.alphaIsTransparency = !!i5437[9]
  i5436.alphaSource = i5437[10]
  i5436.graphicsFormat = i5437[11]
  i5436.sRGBTexture = !!i5437[12]
  i5436.desiredColorSpace = i5437[13]
  i5436.wrapU = i5437[14]
  i5436.wrapV = i5437[15]
  return i5436
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i5438 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i5439 = data
  i5438.position = new pc.Vec3( i5439[0], i5439[1], i5439[2] )
  i5438.scale = new pc.Vec3( i5439[3], i5439[4], i5439[5] )
  i5438.rotation = new pc.Quat(i5439[6], i5439[7], i5439[8], i5439[9])
  return i5438
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i5440 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i5441 = data
  i5440.color = new pc.Color(i5441[0], i5441[1], i5441[2], i5441[3])
  request.r(i5441[4], i5441[5], 0, i5440, 'sprite')
  i5440.flipX = !!i5441[6]
  i5440.flipY = !!i5441[7]
  i5440.drawMode = i5441[8]
  i5440.size = new pc.Vec2( i5441[9], i5441[10] )
  i5440.tileMode = i5441[11]
  i5440.adaptiveModeThreshold = i5441[12]
  i5440.maskInteraction = i5441[13]
  i5440.spriteSortPoint = i5441[14]
  i5440.enabled = !!i5441[15]
  request.r(i5441[16], i5441[17], 0, i5440, 'sharedMaterial')
  var i5443 = i5441[18]
  var i5442 = []
  for(var i = 0; i < i5443.length; i += 2) {
  request.r(i5443[i + 0], i5443[i + 1], 2, i5442, '')
  }
  i5440.sharedMaterials = i5442
  i5440.receiveShadows = !!i5441[19]
  i5440.shadowCastingMode = i5441[20]
  i5440.sortingLayerID = i5441[21]
  i5440.sortingOrder = i5441[22]
  i5440.lightmapIndex = i5441[23]
  i5440.lightmapSceneIndex = i5441[24]
  i5440.lightmapScaleOffset = new pc.Vec4( i5441[25], i5441[26], i5441[27], i5441[28] )
  i5440.lightProbeUsage = i5441[29]
  i5440.reflectionProbeUsage = i5441[30]
  return i5440
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D"] = function (request, data, root) {
  var i5446 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D' )
  var i5447 = data
  i5446.usedByComposite = !!i5447[0]
  i5446.autoTiling = !!i5447[1]
  i5446.size = new pc.Vec2( i5447[2], i5447[3] )
  i5446.edgeRadius = i5447[4]
  i5446.enabled = !!i5447[5]
  i5446.isTrigger = !!i5447[6]
  i5446.usedByEffector = !!i5447[7]
  i5446.density = i5447[8]
  i5446.offset = new pc.Vec2( i5447[9], i5447[10] )
  request.r(i5447[11], i5447[12], 0, i5446, 'material')
  return i5446
}

Deserializers["Food"] = function (request, data, root) {
  var i5448 = root || request.c( 'Food' )
  var i5449 = data
  request.r(i5449[0], i5449[1], 0, i5448, 'MySprite')
  return i5448
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i5450 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i5451 = data
  i5450.name = i5451[0]
  i5450.tagId = i5451[1]
  i5450.enabled = !!i5451[2]
  i5450.isStatic = !!i5451[3]
  i5450.layer = i5451[4]
  return i5450
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i5452 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i5453 = data
  i5452.pivot = new pc.Vec2( i5453[0], i5453[1] )
  i5452.anchorMin = new pc.Vec2( i5453[2], i5453[3] )
  i5452.anchorMax = new pc.Vec2( i5453[4], i5453[5] )
  i5452.sizeDelta = new pc.Vec2( i5453[6], i5453[7] )
  i5452.anchoredPosition3D = new pc.Vec3( i5453[8], i5453[9], i5453[10] )
  i5452.rotation = new pc.Quat(i5453[11], i5453[12], i5453[13], i5453[14])
  i5452.scale = new pc.Vec3( i5453[15], i5453[16], i5453[17] )
  return i5452
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i5454 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i5455 = data
  i5454.planeDistance = i5455[0]
  i5454.referencePixelsPerUnit = i5455[1]
  i5454.isFallbackOverlay = !!i5455[2]
  i5454.renderMode = i5455[3]
  i5454.renderOrder = i5455[4]
  i5454.sortingLayerName = i5455[5]
  i5454.sortingOrder = i5455[6]
  i5454.scaleFactor = i5455[7]
  request.r(i5455[8], i5455[9], 0, i5454, 'worldCamera')
  i5454.overrideSorting = !!i5455[10]
  i5454.pixelPerfect = !!i5455[11]
  i5454.targetDisplay = i5455[12]
  i5454.overridePixelPerfect = !!i5455[13]
  i5454.enabled = !!i5455[14]
  return i5454
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i5456 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i5457 = data
  i5456.m_UiScaleMode = i5457[0]
  i5456.m_ReferencePixelsPerUnit = i5457[1]
  i5456.m_ScaleFactor = i5457[2]
  i5456.m_ReferenceResolution = new pc.Vec2( i5457[3], i5457[4] )
  i5456.m_ScreenMatchMode = i5457[5]
  i5456.m_MatchWidthOrHeight = i5457[6]
  i5456.m_PhysicalUnit = i5457[7]
  i5456.m_FallbackScreenDPI = i5457[8]
  i5456.m_DefaultSpriteDPI = i5457[9]
  i5456.m_DynamicPixelsPerUnit = i5457[10]
  i5456.m_PresetInfoIsWorld = !!i5457[11]
  return i5456
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i5458 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i5459 = data
  i5458.m_IgnoreReversedGraphics = !!i5459[0]
  i5458.m_BlockingObjects = i5459[1]
  i5458.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i5459[2] )
  return i5458
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i5460 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i5461 = data
  i5460.cullTransparentMesh = !!i5461[0]
  return i5460
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i5462 = root || request.c( 'UnityEngine.UI.Image' )
  var i5463 = data
  request.r(i5463[0], i5463[1], 0, i5462, 'm_Sprite')
  i5462.m_Type = i5463[2]
  i5462.m_PreserveAspect = !!i5463[3]
  i5462.m_FillCenter = !!i5463[4]
  i5462.m_FillMethod = i5463[5]
  i5462.m_FillAmount = i5463[6]
  i5462.m_FillClockwise = !!i5463[7]
  i5462.m_FillOrigin = i5463[8]
  i5462.m_UseSpriteMesh = !!i5463[9]
  i5462.m_PixelsPerUnitMultiplier = i5463[10]
  request.r(i5463[11], i5463[12], 0, i5462, 'm_Material')
  i5462.m_Maskable = !!i5463[13]
  i5462.m_Color = new pc.Color(i5463[14], i5463[15], i5463[16], i5463[17])
  i5462.m_RaycastTarget = !!i5463[18]
  i5462.m_RaycastPadding = new pc.Vec4( i5463[19], i5463[20], i5463[21], i5463[22] )
  return i5462
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animation"] = function (request, data, root) {
  var i5464 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animation' )
  var i5465 = data
  i5464.playAutomatically = !!i5465[0]
  request.r(i5465[1], i5465[2], 0, i5464, 'clip')
  var i5467 = i5465[3]
  var i5466 = []
  for(var i = 0; i < i5467.length; i += 2) {
  request.r(i5467[i + 0], i5467[i + 1], 2, i5466, '')
  }
  i5464.clips = i5466
  i5464.wrapMode = i5465[4]
  i5464.enabled = !!i5465[5]
  return i5464
}

Deserializers["UnityEngine.UI.Outline"] = function (request, data, root) {
  var i5470 = root || request.c( 'UnityEngine.UI.Outline' )
  var i5471 = data
  i5470.m_EffectColor = new pc.Color(i5471[0], i5471[1], i5471[2], i5471[3])
  i5470.m_EffectDistance = new pc.Vec2( i5471[4], i5471[5] )
  i5470.m_UseGraphicAlpha = !!i5471[6]
  return i5470
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i5472 = root || request.c( 'UnityEngine.UI.Button' )
  var i5473 = data
  i5472.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i5473[0], i5472.m_OnClick)
  i5472.m_Navigation = request.d('UnityEngine.UI.Navigation', i5473[1], i5472.m_Navigation)
  i5472.m_Transition = i5473[2]
  i5472.m_Colors = request.d('UnityEngine.UI.ColorBlock', i5473[3], i5472.m_Colors)
  i5472.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i5473[4], i5472.m_SpriteState)
  i5472.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i5473[5], i5472.m_AnimationTriggers)
  i5472.m_Interactable = !!i5473[6]
  request.r(i5473[7], i5473[8], 0, i5472, 'm_TargetGraphic')
  return i5472
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i5474 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i5475 = data
  i5474.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i5475[0], i5474.m_PersistentCalls)
  return i5474
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i5476 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i5477 = data
  var i5479 = i5477[0]
  var i5478 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i5479.length; i += 1) {
    i5478.add(request.d('UnityEngine.Events.PersistentCall', i5479[i + 0]));
  }
  i5476.m_Calls = i5478
  return i5476
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i5482 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i5483 = data
  request.r(i5483[0], i5483[1], 0, i5482, 'm_Target')
  i5482.m_TargetAssemblyTypeName = i5483[2]
  i5482.m_MethodName = i5483[3]
  i5482.m_Mode = i5483[4]
  i5482.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i5483[5], i5482.m_Arguments)
  i5482.m_CallState = i5483[6]
  return i5482
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i5484 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i5485 = data
  request.r(i5485[0], i5485[1], 0, i5484, 'm_ObjectArgument')
  i5484.m_ObjectArgumentAssemblyTypeName = i5485[2]
  i5484.m_IntArgument = i5485[3]
  i5484.m_FloatArgument = i5485[4]
  i5484.m_StringArgument = i5485[5]
  i5484.m_BoolArgument = !!i5485[6]
  return i5484
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i5486 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i5487 = data
  i5486.m_Mode = i5487[0]
  i5486.m_WrapAround = !!i5487[1]
  request.r(i5487[2], i5487[3], 0, i5486, 'm_SelectOnUp')
  request.r(i5487[4], i5487[5], 0, i5486, 'm_SelectOnDown')
  request.r(i5487[6], i5487[7], 0, i5486, 'm_SelectOnLeft')
  request.r(i5487[8], i5487[9], 0, i5486, 'm_SelectOnRight')
  return i5486
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i5488 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i5489 = data
  i5488.m_NormalColor = new pc.Color(i5489[0], i5489[1], i5489[2], i5489[3])
  i5488.m_HighlightedColor = new pc.Color(i5489[4], i5489[5], i5489[6], i5489[7])
  i5488.m_PressedColor = new pc.Color(i5489[8], i5489[9], i5489[10], i5489[11])
  i5488.m_SelectedColor = new pc.Color(i5489[12], i5489[13], i5489[14], i5489[15])
  i5488.m_DisabledColor = new pc.Color(i5489[16], i5489[17], i5489[18], i5489[19])
  i5488.m_ColorMultiplier = i5489[20]
  i5488.m_FadeDuration = i5489[21]
  return i5488
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i5490 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i5491 = data
  request.r(i5491[0], i5491[1], 0, i5490, 'm_HighlightedSprite')
  request.r(i5491[2], i5491[3], 0, i5490, 'm_PressedSprite')
  request.r(i5491[4], i5491[5], 0, i5490, 'm_SelectedSprite')
  request.r(i5491[6], i5491[7], 0, i5490, 'm_DisabledSprite')
  return i5490
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i5492 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i5493 = data
  i5492.m_NormalTrigger = i5493[0]
  i5492.m_HighlightedTrigger = i5493[1]
  i5492.m_PressedTrigger = i5493[2]
  i5492.m_SelectedTrigger = i5493[3]
  i5492.m_DisabledTrigger = i5493[4]
  return i5492
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i5494 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i5495 = data
  i5494.m_hasFontAssetChanged = !!i5495[0]
  request.r(i5495[1], i5495[2], 0, i5494, 'm_baseMaterial')
  i5494.m_maskOffset = new pc.Vec4( i5495[3], i5495[4], i5495[5], i5495[6] )
  i5494.m_text = i5495[7]
  i5494.m_isRightToLeft = !!i5495[8]
  request.r(i5495[9], i5495[10], 0, i5494, 'm_fontAsset')
  request.r(i5495[11], i5495[12], 0, i5494, 'm_sharedMaterial')
  var i5497 = i5495[13]
  var i5496 = []
  for(var i = 0; i < i5497.length; i += 2) {
  request.r(i5497[i + 0], i5497[i + 1], 2, i5496, '')
  }
  i5494.m_fontSharedMaterials = i5496
  request.r(i5495[14], i5495[15], 0, i5494, 'm_fontMaterial')
  var i5499 = i5495[16]
  var i5498 = []
  for(var i = 0; i < i5499.length; i += 2) {
  request.r(i5499[i + 0], i5499[i + 1], 2, i5498, '')
  }
  i5494.m_fontMaterials = i5498
  i5494.m_fontColor32 = UnityEngine.Color32.ConstructColor(i5495[17], i5495[18], i5495[19], i5495[20])
  i5494.m_fontColor = new pc.Color(i5495[21], i5495[22], i5495[23], i5495[24])
  i5494.m_enableVertexGradient = !!i5495[25]
  i5494.m_colorMode = i5495[26]
  i5494.m_fontColorGradient = request.d('TMPro.VertexGradient', i5495[27], i5494.m_fontColorGradient)
  request.r(i5495[28], i5495[29], 0, i5494, 'm_fontColorGradientPreset')
  request.r(i5495[30], i5495[31], 0, i5494, 'm_spriteAsset')
  i5494.m_tintAllSprites = !!i5495[32]
  request.r(i5495[33], i5495[34], 0, i5494, 'm_StyleSheet')
  i5494.m_TextStyleHashCode = i5495[35]
  i5494.m_overrideHtmlColors = !!i5495[36]
  i5494.m_faceColor = UnityEngine.Color32.ConstructColor(i5495[37], i5495[38], i5495[39], i5495[40])
  i5494.m_fontSize = i5495[41]
  i5494.m_fontSizeBase = i5495[42]
  i5494.m_fontWeight = i5495[43]
  i5494.m_enableAutoSizing = !!i5495[44]
  i5494.m_fontSizeMin = i5495[45]
  i5494.m_fontSizeMax = i5495[46]
  i5494.m_fontStyle = i5495[47]
  i5494.m_HorizontalAlignment = i5495[48]
  i5494.m_VerticalAlignment = i5495[49]
  i5494.m_textAlignment = i5495[50]
  i5494.m_characterSpacing = i5495[51]
  i5494.m_wordSpacing = i5495[52]
  i5494.m_lineSpacing = i5495[53]
  i5494.m_lineSpacingMax = i5495[54]
  i5494.m_paragraphSpacing = i5495[55]
  i5494.m_charWidthMaxAdj = i5495[56]
  i5494.m_enableWordWrapping = !!i5495[57]
  i5494.m_wordWrappingRatios = i5495[58]
  i5494.m_overflowMode = i5495[59]
  request.r(i5495[60], i5495[61], 0, i5494, 'm_linkedTextComponent')
  request.r(i5495[62], i5495[63], 0, i5494, 'parentLinkedComponent')
  i5494.m_enableKerning = !!i5495[64]
  i5494.m_enableExtraPadding = !!i5495[65]
  i5494.checkPaddingRequired = !!i5495[66]
  i5494.m_isRichText = !!i5495[67]
  i5494.m_parseCtrlCharacters = !!i5495[68]
  i5494.m_isOrthographic = !!i5495[69]
  i5494.m_isCullingEnabled = !!i5495[70]
  i5494.m_horizontalMapping = i5495[71]
  i5494.m_verticalMapping = i5495[72]
  i5494.m_uvLineOffset = i5495[73]
  i5494.m_geometrySortingOrder = i5495[74]
  i5494.m_IsTextObjectScaleStatic = !!i5495[75]
  i5494.m_VertexBufferAutoSizeReduction = !!i5495[76]
  i5494.m_useMaxVisibleDescender = !!i5495[77]
  i5494.m_pageToDisplay = i5495[78]
  i5494.m_margin = new pc.Vec4( i5495[79], i5495[80], i5495[81], i5495[82] )
  i5494.m_isUsingLegacyAnimationComponent = !!i5495[83]
  i5494.m_isVolumetricText = !!i5495[84]
  request.r(i5495[85], i5495[86], 0, i5494, 'm_Material')
  i5494.m_Maskable = !!i5495[87]
  i5494.m_Color = new pc.Color(i5495[88], i5495[89], i5495[90], i5495[91])
  i5494.m_RaycastTarget = !!i5495[92]
  i5494.m_RaycastPadding = new pc.Vec4( i5495[93], i5495[94], i5495[95], i5495[96] )
  return i5494
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i5500 = root || request.c( 'TMPro.VertexGradient' )
  var i5501 = data
  i5500.topLeft = new pc.Color(i5501[0], i5501[1], i5501[2], i5501[3])
  i5500.topRight = new pc.Color(i5501[4], i5501[5], i5501[6], i5501[7])
  i5500.bottomLeft = new pc.Color(i5501[8], i5501[9], i5501[10], i5501[11])
  i5500.bottomRight = new pc.Color(i5501[12], i5501[13], i5501[14], i5501[15])
  return i5500
}

Deserializers["EndCardController"] = function (request, data, root) {
  var i5502 = root || request.c( 'EndCardController' )
  var i5503 = data
  i5502.alwaysShowEndcardTESTING = !!i5503[0]
  i5502.useBG = !!i5503[1]
  i5502.useOverlay = !!i5503[2]
  i5502.EndCardOpenedEvent = request.d('UnityEngine.Events.UnityEvent', i5503[3], i5502.EndCardOpenedEvent)
  i5502._backgroundColor = new pc.Color(i5503[4], i5503[5], i5503[6], i5503[7])
  request.r(i5503[8], i5503[9], 0, i5502, '_backgroundTexture')
  request.r(i5503[10], i5503[11], 0, i5502, '_iconTexture')
  i5502._iconColor = new pc.Color(i5503[12], i5503[13], i5503[14], i5503[15])
  request.r(i5503[16], i5503[17], 0, i5502, '_buttonTexture')
  i5502._buttonColor = new pc.Color(i5503[18], i5503[19], i5503[20], i5503[21])
  i5502._endCardDescriptionText = i5503[22]
  i5502._endCardDescriptionTextSecondry = i5503[23]
  i5502._CTAButtonText = i5503[24]
  i5502._useBestFitOnCTA = !!i5503[25]
  i5502._CTAFontColor = new pc.Color(i5503[26], i5503[27], i5503[28], i5503[29])
  i5502._descriptionFontColor = new pc.Color(i5503[30], i5503[31], i5503[32], i5503[33])
  i5502._descriptionFontColorSecondry = new pc.Color(i5503[34], i5503[35], i5503[36], i5503[37])
  request.r(i5503[38], i5503[39], 0, i5502, '_CTAFont')
  request.r(i5503[40], i5503[41], 0, i5502, '_descriptionFont')
  request.r(i5503[42], i5503[43], 0, i5502, '_descriptionFontSecondry')
  i5502._CTAFontSize = i5503[44]
  i5502._descriptionFontSize = i5503[45]
  i5502._descriptionFontSizeSecondry = i5503[46]
  i5502._centerDescriptionX = !!i5503[47]
  i5502._centerDescriptionY = !!i5503[48]
  i5502._centerDescriptionXSecondry = !!i5503[49]
  i5502._centerDescriptionYSecondry = !!i5503[50]
  i5502._centerButtonX = !!i5503[51]
  i5502._centerButtonY = !!i5503[52]
  i5502._descriptionPositionX = i5503[53]
  i5502._descriptionPositionY = i5503[54]
  i5502._descriptionPositionXSecondry = i5503[55]
  i5502._descriptionPositionYSecondry = i5503[56]
  i5502._buttonPositionX = i5503[57]
  i5502._buttonPositionY = i5503[58]
  i5502._CTAFontSizeLandscape = i5503[59]
  i5502._descriptionFontSizeLandscape = i5503[60]
  i5502._descriptionFontSizeLandscapeSecondry = i5503[61]
  i5502._centerDescriptionXLandscape = !!i5503[62]
  i5502._centerDescriptionYLandscape = !!i5503[63]
  i5502._centerDescriptionXLandscapeSecondry = !!i5503[64]
  i5502._centerDescriptionYLandscapeSecondry = !!i5503[65]
  i5502._centerButtonXLandscape = !!i5503[66]
  i5502._centerButtonYLandscape = !!i5503[67]
  i5502._descriptionPositionXLandscape = i5503[68]
  i5502._descriptionPositionYLandscape = i5503[69]
  i5502._descriptionPositionXLandscapeSecondry = i5503[70]
  i5502._descriptionPositionYLandscapeSecondry = i5503[71]
  i5502._buttonPositionXLandscape = i5503[72]
  i5502._buttonPositionYLandscape = i5503[73]
  i5502._centerIconX = !!i5503[74]
  i5502._centerIconY = !!i5503[75]
  i5502._iconPositionX = i5503[76]
  i5502._iconPositionY = i5503[77]
  i5502._iconSize = i5503[78]
  i5502._roundEdgesOnIcon = !!i5503[79]
  i5502._centerIconXLandscape = !!i5503[80]
  i5502._centerIconYLandscape = !!i5503[81]
  i5502._iconPositionXLandscape = i5503[82]
  i5502._iconPositionYLandscape = i5503[83]
  i5502._iconSizeLandscape = i5503[84]
  i5502._roundEdgesOnIconLandscape = !!i5503[85]
  i5502._endCardClickableOptions = i5503[86]
  i5502._buttonAnimationType = i5503[87]
  i5502._endCardPortraitAnimationType = i5503[88]
  i5502._endCardLandscapeAnimationType = i5503[89]
  i5502.openStoreAtEndCardOpen = !!i5503[90]
  request.r(i5503[91], i5503[92], 0, i5502, '_backgroundImage')
  request.r(i5503[93], i5503[94], 0, i5502, '_CTAButton')
  request.r(i5503[95], i5503[96], 0, i5502, '_ScreenCTAButton')
  request.r(i5503[97], i5503[98], 0, i5502, '_CTAButtonTextText')
  request.r(i5503[99], i5503[100], 0, i5502, '_EndCardDescriptionTextText')
  request.r(i5503[101], i5503[102], 0, i5502, '_EndCardDescriptionTextTextSecondry')
  request.r(i5503[103], i5503[104], 0, i5502, '_maskIcon')
  request.r(i5503[105], i5503[106], 0, i5502, '_iconRect')
  request.r(i5503[107], i5503[108], 0, i5502, '_iconRectMask')
  request.r(i5503[109], i5503[110], 0, i5502, '_descriptionRect')
  request.r(i5503[111], i5503[112], 0, i5502, '_descriptionRectSecondry')
  request.r(i5503[113], i5503[114], 0, i5502, '_buttonRect')
  request.r(i5503[115], i5503[116], 0, i5502, '_CTAButtonAnimator')
  request.r(i5503[117], i5503[118], 0, i5502, '_endCardAnimator')
  request.r(i5503[119], i5503[120], 0, i5502, '_iconImage')
  request.r(i5503[121], i5503[122], 0, i5502, '_CTAButtonImage')
  return i5502
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i5504 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i5505 = data
  i5504.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i5505[0], i5504.m_PersistentCalls)
  return i5504
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i5506 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i5507 = data
  request.r(i5507[0], i5507[1], 0, i5506, 'animatorController')
  request.r(i5507[2], i5507[3], 0, i5506, 'avatar')
  i5506.updateMode = i5507[4]
  i5506.hasTransformHierarchy = !!i5507[5]
  i5506.applyRootMotion = !!i5507[6]
  var i5509 = i5507[7]
  var i5508 = []
  for(var i = 0; i < i5509.length; i += 2) {
  request.r(i5509[i + 0], i5509[i + 1], 2, i5508, '')
  }
  i5506.humanBones = i5508
  i5506.enabled = !!i5507[8]
  return i5506
}

Deserializers["EndCardSetScale"] = function (request, data, root) {
  var i5512 = root || request.c( 'EndCardSetScale' )
  var i5513 = data
  return i5512
}

Deserializers["UnityEngine.UI.AspectRatioFitter"] = function (request, data, root) {
  var i5514 = root || request.c( 'UnityEngine.UI.AspectRatioFitter' )
  var i5515 = data
  i5514.m_AspectMode = i5515[0]
  i5514.m_AspectRatio = i5515[1]
  return i5514
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i5516 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i5517 = data
  request.r(i5517[0], i5517[1], 0, i5516, 'm_Texture')
  i5516.m_UVRect = UnityEngine.Rect.MinMaxRect(i5517[2], i5517[3], i5517[4], i5517[5])
  request.r(i5517[6], i5517[7], 0, i5516, 'm_Material')
  i5516.m_Maskable = !!i5517[8]
  i5516.m_Color = new pc.Color(i5517[9], i5517[10], i5517[11], i5517[12])
  i5516.m_RaycastTarget = !!i5517[13]
  i5516.m_RaycastPadding = new pc.Vec4( i5517[14], i5517[15], i5517[16], i5517[17] )
  return i5516
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i5518 = root || request.c( 'UnityEngine.UI.Mask' )
  var i5519 = data
  i5518.m_ShowMaskGraphic = !!i5519[0]
  return i5518
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i5520 = root || request.c( 'UnityEngine.UI.Text' )
  var i5521 = data
  i5520.m_FontData = request.d('UnityEngine.UI.FontData', i5521[0], i5520.m_FontData)
  i5520.m_Text = i5521[1]
  request.r(i5521[2], i5521[3], 0, i5520, 'm_Material')
  i5520.m_Maskable = !!i5521[4]
  i5520.m_Color = new pc.Color(i5521[5], i5521[6], i5521[7], i5521[8])
  i5520.m_RaycastTarget = !!i5521[9]
  i5520.m_RaycastPadding = new pc.Vec4( i5521[10], i5521[11], i5521[12], i5521[13] )
  return i5520
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i5522 = root || request.c( 'UnityEngine.UI.FontData' )
  var i5523 = data
  request.r(i5523[0], i5523[1], 0, i5522, 'm_Font')
  i5522.m_FontSize = i5523[2]
  i5522.m_FontStyle = i5523[3]
  i5522.m_BestFit = !!i5523[4]
  i5522.m_MinSize = i5523[5]
  i5522.m_MaxSize = i5523[6]
  i5522.m_Alignment = i5523[7]
  i5522.m_AlignByGeometry = !!i5523[8]
  i5522.m_RichText = !!i5523[9]
  i5522.m_HorizontalOverflow = i5523[10]
  i5522.m_VerticalOverflow = i5523[11]
  i5522.m_LineSpacing = i5523[12]
  return i5522
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i5524 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i5525 = data
  i5524.m_Alpha = i5525[0]
  i5524.m_Interactable = !!i5525[1]
  i5524.m_BlocksRaycasts = !!i5525[2]
  i5524.m_IgnoreParentGroups = !!i5525[3]
  i5524.enabled = !!i5525[4]
  return i5524
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i5526 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i5527 = data
  i5526.name = i5527[0]
  i5526.index = i5527[1]
  i5526.startup = !!i5527[2]
  return i5526
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i5528 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i5529 = data
  i5528.aspect = i5529[0]
  i5528.orthographic = !!i5529[1]
  i5528.orthographicSize = i5529[2]
  i5528.backgroundColor = new pc.Color(i5529[3], i5529[4], i5529[5], i5529[6])
  i5528.nearClipPlane = i5529[7]
  i5528.farClipPlane = i5529[8]
  i5528.fieldOfView = i5529[9]
  i5528.depth = i5529[10]
  i5528.clearFlags = i5529[11]
  i5528.cullingMask = i5529[12]
  i5528.rect = i5529[13]
  request.r(i5529[14], i5529[15], 0, i5528, 'targetTexture')
  i5528.usePhysicalProperties = !!i5529[16]
  i5528.focalLength = i5529[17]
  i5528.sensorSize = new pc.Vec2( i5529[18], i5529[19] )
  i5528.lensShift = new pc.Vec2( i5529[20], i5529[21] )
  i5528.gateFit = i5529[22]
  i5528.commandBufferCount = i5529[23]
  i5528.cameraType = i5529[24]
  i5528.enabled = !!i5529[25]
  return i5528
}

Deserializers["UnityEngine.EventSystems.Physics2DRaycaster"] = function (request, data, root) {
  var i5530 = root || request.c( 'UnityEngine.EventSystems.Physics2DRaycaster' )
  var i5531 = data
  i5530.m_EventMask = UnityEngine.LayerMask.FromIntegerValue( i5531[0] )
  i5530.m_MaxRayIntersections = i5531[1]
  return i5530
}

Deserializers["GameManager"] = function (request, data, root) {
  var i5532 = root || request.c( 'GameManager' )
  var i5533 = data
  var i5535 = i5533[0]
  var i5534 = new (System.Collections.Generic.List$1(Bridge.ns('GrillPlacement')))
  for(var i = 0; i < i5535.length; i += 2) {
  request.r(i5535[i + 0], i5535[i + 1], 1, i5534, '')
  }
  i5532.Placements = i5534
  request.r(i5533[1], i5533[2], 0, i5532, 'FoodPrefab')
  request.r(i5533[3], i5533[4], 0, i5532, 'PivotLeft')
  request.r(i5533[5], i5533[6], 0, i5532, 'PivotRigth')
  request.r(i5533[7], i5533[8], 0, i5532, 'PivotMid')
  request.r(i5533[9], i5533[10], 0, i5532, 'PivotMaxRigth')
  var i5537 = i5533[11]
  var i5536 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i5537.length; i += 2) {
  request.r(i5537[i + 0], i5537[i + 1], 1, i5536, '')
  }
  i5532.MeatFoodSprites = i5536
  var i5539 = i5533[12]
  var i5538 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i5539.length; i += 2) {
  request.r(i5539[i + 0], i5539[i + 1], 1, i5538, '')
  }
  i5532.GreenFoodSprites = i5538
  var i5541 = i5533[13]
  var i5540 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i5541.length; i += 2) {
  request.r(i5541[i + 0], i5541[i + 1], 1, i5540, '')
  }
  i5532.MixFoodSprites = i5540
  var i5543 = i5533[14]
  var i5542 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i5543.length; i += 2) {
  request.r(i5543[i + 0], i5543[i + 1], 1, i5542, '')
  }
  i5532.ChoosenSprite = i5542
  request.r(i5533[15], i5533[16], 0, i5532, 'Belt')
  i5532.BeltSpeed = i5533[17]
  i5532.FoodSpeed = i5533[18]
  i5532.UseGreenFood = !!i5533[19]
  i5532.UseMeetFood = !!i5533[20]
  i5532.GameOver = !!i5533[21]
  request.r(i5533[22], i5533[23], 0, i5532, 'PanelWin')
  request.r(i5533[24], i5533[25], 0, i5532, 'PlayButton')
  request.r(i5533[26], i5533[27], 0, i5532, 'HandMotion')
  request.r(i5533[28], i5533[29], 0, i5532, 'FirstSprite')
  return i5532
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i5548 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i5549 = data
  request.r(i5549[0], i5549[1], 0, i5548, 'clip')
  request.r(i5549[2], i5549[3], 0, i5548, 'outputAudioMixerGroup')
  i5548.playOnAwake = !!i5549[4]
  i5548.loop = !!i5549[5]
  i5548.time = i5549[6]
  i5548.volume = i5549[7]
  i5548.pitch = i5549[8]
  i5548.enabled = !!i5549[9]
  return i5548
}

Deserializers["GrillPlacement"] = function (request, data, root) {
  var i5550 = root || request.c( 'GrillPlacement' )
  var i5551 = data
  request.r(i5551[0], i5551[1], 0, i5550, 'MyImage')
  request.r(i5551[2], i5551[3], 0, i5550, 'Sprite')
  request.r(i5551[4], i5551[5], 0, i5550, 'InfoTxt')
  var i5553 = i5551[6]
  var i5552 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i5553.length; i += 2) {
  request.r(i5553[i + 0], i5553[i + 1], 1, i5552, '')
  }
  i5550.Spots = i5552
  i5550.Active = !!i5551[7]
  i5550.visibletest = !!i5551[8]
  request.r(i5551[9], i5551[10], 0, i5550, 'DoneImg')
  return i5550
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i5556 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i5557 = data
  i5556.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i5557[0], i5556.main)
  i5556.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i5557[1], i5556.colorBySpeed)
  i5556.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i5557[2], i5556.colorOverLifetime)
  i5556.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i5557[3], i5556.emission)
  i5556.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i5557[4], i5556.rotationBySpeed)
  i5556.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i5557[5], i5556.rotationOverLifetime)
  i5556.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i5557[6], i5556.shape)
  i5556.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i5557[7], i5556.sizeBySpeed)
  i5556.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i5557[8], i5556.sizeOverLifetime)
  i5556.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i5557[9], i5556.textureSheetAnimation)
  i5556.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i5557[10], i5556.velocityOverLifetime)
  i5556.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i5557[11], i5556.noise)
  i5556.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i5557[12], i5556.inheritVelocity)
  i5556.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i5557[13], i5556.forceOverLifetime)
  i5556.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i5557[14], i5556.limitVelocityOverLifetime)
  i5556.useAutoRandomSeed = !!i5557[15]
  i5556.randomSeed = i5557[16]
  return i5556
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i5558 = root || new pc.ParticleSystemMain()
  var i5559 = data
  i5558.duration = i5559[0]
  i5558.loop = !!i5559[1]
  i5558.prewarm = !!i5559[2]
  i5558.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5559[3], i5558.startDelay)
  i5558.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5559[4], i5558.startLifetime)
  i5558.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5559[5], i5558.startSpeed)
  i5558.startSize3D = !!i5559[6]
  i5558.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5559[7], i5558.startSizeX)
  i5558.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5559[8], i5558.startSizeY)
  i5558.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5559[9], i5558.startSizeZ)
  i5558.startRotation3D = !!i5559[10]
  i5558.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5559[11], i5558.startRotationX)
  i5558.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5559[12], i5558.startRotationY)
  i5558.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5559[13], i5558.startRotationZ)
  i5558.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i5559[14], i5558.startColor)
  i5558.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5559[15], i5558.gravityModifier)
  i5558.simulationSpace = i5559[16]
  request.r(i5559[17], i5559[18], 0, i5558, 'customSimulationSpace')
  i5558.simulationSpeed = i5559[19]
  i5558.useUnscaledTime = !!i5559[20]
  i5558.scalingMode = i5559[21]
  i5558.playOnAwake = !!i5559[22]
  i5558.maxParticles = i5559[23]
  i5558.emitterVelocityMode = i5559[24]
  i5558.stopAction = i5559[25]
  return i5558
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i5560 = root || new pc.MinMaxCurve()
  var i5561 = data
  i5560.mode = i5561[0]
  i5560.curveMin = new pc.AnimationCurve( { keys_flow: i5561[1] } )
  i5560.curveMax = new pc.AnimationCurve( { keys_flow: i5561[2] } )
  i5560.curveMultiplier = i5561[3]
  i5560.constantMin = i5561[4]
  i5560.constantMax = i5561[5]
  return i5560
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i5562 = root || new pc.MinMaxGradient()
  var i5563 = data
  i5562.mode = i5563[0]
  i5562.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i5563[1], i5562.gradientMin)
  i5562.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i5563[2], i5562.gradientMax)
  i5562.colorMin = new pc.Color(i5563[3], i5563[4], i5563[5], i5563[6])
  i5562.colorMax = new pc.Color(i5563[7], i5563[8], i5563[9], i5563[10])
  return i5562
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i5564 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i5565 = data
  i5564.mode = i5565[0]
  var i5567 = i5565[1]
  var i5566 = []
  for(var i = 0; i < i5567.length; i += 1) {
    i5566.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i5567[i + 0]) );
  }
  i5564.colorKeys = i5566
  var i5569 = i5565[2]
  var i5568 = []
  for(var i = 0; i < i5569.length; i += 1) {
    i5568.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i5569[i + 0]) );
  }
  i5564.alphaKeys = i5568
  return i5564
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i5570 = root || new pc.ParticleSystemColorBySpeed()
  var i5571 = data
  i5570.enabled = !!i5571[0]
  i5570.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i5571[1], i5570.color)
  i5570.range = new pc.Vec2( i5571[2], i5571[3] )
  return i5570
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i5574 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i5575 = data
  i5574.color = new pc.Color(i5575[0], i5575[1], i5575[2], i5575[3])
  i5574.time = i5575[4]
  return i5574
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i5578 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i5579 = data
  i5578.alpha = i5579[0]
  i5578.time = i5579[1]
  return i5578
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i5580 = root || new pc.ParticleSystemColorOverLifetime()
  var i5581 = data
  i5580.enabled = !!i5581[0]
  i5580.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i5581[1], i5580.color)
  return i5580
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i5582 = root || new pc.ParticleSystemEmitter()
  var i5583 = data
  i5582.enabled = !!i5583[0]
  i5582.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5583[1], i5582.rateOverTime)
  i5582.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5583[2], i5582.rateOverDistance)
  var i5585 = i5583[3]
  var i5584 = []
  for(var i = 0; i < i5585.length; i += 1) {
    i5584.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i5585[i + 0]) );
  }
  i5582.bursts = i5584
  return i5582
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i5588 = root || new pc.ParticleSystemBurst()
  var i5589 = data
  i5588.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5589[0], i5588.count)
  i5588.cycleCount = i5589[1]
  i5588.minCount = i5589[2]
  i5588.maxCount = i5589[3]
  i5588.repeatInterval = i5589[4]
  i5588.time = i5589[5]
  return i5588
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i5590 = root || new pc.ParticleSystemRotationBySpeed()
  var i5591 = data
  i5590.enabled = !!i5591[0]
  i5590.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5591[1], i5590.x)
  i5590.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5591[2], i5590.y)
  i5590.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5591[3], i5590.z)
  i5590.separateAxes = !!i5591[4]
  i5590.range = new pc.Vec2( i5591[5], i5591[6] )
  return i5590
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i5592 = root || new pc.ParticleSystemRotationOverLifetime()
  var i5593 = data
  i5592.enabled = !!i5593[0]
  i5592.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5593[1], i5592.x)
  i5592.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5593[2], i5592.y)
  i5592.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5593[3], i5592.z)
  i5592.separateAxes = !!i5593[4]
  return i5592
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i5594 = root || new pc.ParticleSystemShape()
  var i5595 = data
  i5594.enabled = !!i5595[0]
  i5594.shapeType = i5595[1]
  i5594.randomDirectionAmount = i5595[2]
  i5594.sphericalDirectionAmount = i5595[3]
  i5594.randomPositionAmount = i5595[4]
  i5594.alignToDirection = !!i5595[5]
  i5594.radius = i5595[6]
  i5594.radiusMode = i5595[7]
  i5594.radiusSpread = i5595[8]
  i5594.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5595[9], i5594.radiusSpeed)
  i5594.radiusThickness = i5595[10]
  i5594.angle = i5595[11]
  i5594.length = i5595[12]
  i5594.boxThickness = new pc.Vec3( i5595[13], i5595[14], i5595[15] )
  i5594.meshShapeType = i5595[16]
  request.r(i5595[17], i5595[18], 0, i5594, 'mesh')
  request.r(i5595[19], i5595[20], 0, i5594, 'meshRenderer')
  request.r(i5595[21], i5595[22], 0, i5594, 'skinnedMeshRenderer')
  i5594.useMeshMaterialIndex = !!i5595[23]
  i5594.meshMaterialIndex = i5595[24]
  i5594.useMeshColors = !!i5595[25]
  i5594.normalOffset = i5595[26]
  i5594.arc = i5595[27]
  i5594.arcMode = i5595[28]
  i5594.arcSpread = i5595[29]
  i5594.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5595[30], i5594.arcSpeed)
  i5594.donutRadius = i5595[31]
  i5594.position = new pc.Vec3( i5595[32], i5595[33], i5595[34] )
  i5594.rotation = new pc.Vec3( i5595[35], i5595[36], i5595[37] )
  i5594.scale = new pc.Vec3( i5595[38], i5595[39], i5595[40] )
  return i5594
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i5596 = root || new pc.ParticleSystemSizeBySpeed()
  var i5597 = data
  i5596.enabled = !!i5597[0]
  i5596.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5597[1], i5596.x)
  i5596.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5597[2], i5596.y)
  i5596.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5597[3], i5596.z)
  i5596.separateAxes = !!i5597[4]
  i5596.range = new pc.Vec2( i5597[5], i5597[6] )
  return i5596
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i5598 = root || new pc.ParticleSystemSizeOverLifetime()
  var i5599 = data
  i5598.enabled = !!i5599[0]
  i5598.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5599[1], i5598.x)
  i5598.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5599[2], i5598.y)
  i5598.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5599[3], i5598.z)
  i5598.separateAxes = !!i5599[4]
  return i5598
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i5600 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i5601 = data
  i5600.enabled = !!i5601[0]
  i5600.mode = i5601[1]
  i5600.animation = i5601[2]
  i5600.numTilesX = i5601[3]
  i5600.numTilesY = i5601[4]
  i5600.useRandomRow = !!i5601[5]
  i5600.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5601[6], i5600.frameOverTime)
  i5600.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5601[7], i5600.startFrame)
  i5600.cycleCount = i5601[8]
  i5600.rowIndex = i5601[9]
  i5600.flipU = i5601[10]
  i5600.flipV = i5601[11]
  i5600.spriteCount = i5601[12]
  var i5603 = i5601[13]
  var i5602 = []
  for(var i = 0; i < i5603.length; i += 2) {
  request.r(i5603[i + 0], i5603[i + 1], 2, i5602, '')
  }
  i5600.sprites = i5602
  return i5600
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i5606 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i5607 = data
  i5606.enabled = !!i5607[0]
  i5606.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5607[1], i5606.x)
  i5606.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5607[2], i5606.y)
  i5606.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5607[3], i5606.z)
  i5606.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5607[4], i5606.radial)
  i5606.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5607[5], i5606.speedModifier)
  i5606.space = i5607[6]
  i5606.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5607[7], i5606.orbitalX)
  i5606.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5607[8], i5606.orbitalY)
  i5606.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5607[9], i5606.orbitalZ)
  i5606.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5607[10], i5606.orbitalOffsetX)
  i5606.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5607[11], i5606.orbitalOffsetY)
  i5606.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5607[12], i5606.orbitalOffsetZ)
  return i5606
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i5608 = root || new pc.ParticleSystemNoise()
  var i5609 = data
  i5608.enabled = !!i5609[0]
  i5608.separateAxes = !!i5609[1]
  i5608.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5609[2], i5608.strengthX)
  i5608.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5609[3], i5608.strengthY)
  i5608.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5609[4], i5608.strengthZ)
  i5608.frequency = i5609[5]
  i5608.damping = !!i5609[6]
  i5608.octaveCount = i5609[7]
  i5608.octaveMultiplier = i5609[8]
  i5608.octaveScale = i5609[9]
  i5608.quality = i5609[10]
  i5608.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5609[11], i5608.scrollSpeed)
  i5608.scrollSpeedMultiplier = i5609[12]
  i5608.remapEnabled = !!i5609[13]
  i5608.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5609[14], i5608.remapX)
  i5608.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5609[15], i5608.remapY)
  i5608.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5609[16], i5608.remapZ)
  i5608.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5609[17], i5608.positionAmount)
  i5608.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5609[18], i5608.rotationAmount)
  i5608.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5609[19], i5608.sizeAmount)
  return i5608
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i5610 = root || new pc.ParticleSystemInheritVelocity()
  var i5611 = data
  i5610.enabled = !!i5611[0]
  i5610.mode = i5611[1]
  i5610.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5611[2], i5610.curve)
  return i5610
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i5612 = root || new pc.ParticleSystemForceOverLifetime()
  var i5613 = data
  i5612.enabled = !!i5613[0]
  i5612.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5613[1], i5612.x)
  i5612.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5613[2], i5612.y)
  i5612.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5613[3], i5612.z)
  i5612.space = i5613[4]
  i5612.randomized = !!i5613[5]
  return i5612
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i5614 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i5615 = data
  i5614.enabled = !!i5615[0]
  i5614.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5615[1], i5614.limit)
  i5614.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5615[2], i5614.limitX)
  i5614.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5615[3], i5614.limitY)
  i5614.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5615[4], i5614.limitZ)
  i5614.dampen = i5615[5]
  i5614.separateAxes = !!i5615[6]
  i5614.space = i5615[7]
  i5614.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5615[8], i5614.drag)
  i5614.multiplyDragByParticleSize = !!i5615[9]
  i5614.multiplyDragByParticleVelocity = !!i5615[10]
  return i5614
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i5616 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i5617 = data
  request.r(i5617[0], i5617[1], 0, i5616, 'mesh')
  i5616.meshCount = i5617[2]
  i5616.activeVertexStreamsCount = i5617[3]
  i5616.alignment = i5617[4]
  i5616.renderMode = i5617[5]
  i5616.sortMode = i5617[6]
  i5616.lengthScale = i5617[7]
  i5616.velocityScale = i5617[8]
  i5616.cameraVelocityScale = i5617[9]
  i5616.normalDirection = i5617[10]
  i5616.sortingFudge = i5617[11]
  i5616.minParticleSize = i5617[12]
  i5616.maxParticleSize = i5617[13]
  i5616.pivot = new pc.Vec3( i5617[14], i5617[15], i5617[16] )
  request.r(i5617[17], i5617[18], 0, i5616, 'trailMaterial')
  i5616.applyActiveColorSpace = !!i5617[19]
  i5616.enabled = !!i5617[20]
  request.r(i5617[21], i5617[22], 0, i5616, 'sharedMaterial')
  var i5619 = i5617[23]
  var i5618 = []
  for(var i = 0; i < i5619.length; i += 2) {
  request.r(i5619[i + 0], i5619[i + 1], 2, i5618, '')
  }
  i5616.sharedMaterials = i5618
  i5616.receiveShadows = !!i5617[24]
  i5616.shadowCastingMode = i5617[25]
  i5616.sortingLayerID = i5617[26]
  i5616.sortingOrder = i5617[27]
  i5616.lightmapIndex = i5617[28]
  i5616.lightmapSceneIndex = i5617[29]
  i5616.lightmapScaleOffset = new pc.Vec4( i5617[30], i5617[31], i5617[32], i5617[33] )
  i5616.lightProbeUsage = i5617[34]
  i5616.reflectionProbeUsage = i5617[35]
  return i5616
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D"] = function (request, data, root) {
  var i5620 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D' )
  var i5621 = data
  i5620.bodyType = i5621[0]
  request.r(i5621[1], i5621[2], 0, i5620, 'material')
  i5620.simulated = !!i5621[3]
  i5620.useAutoMass = !!i5621[4]
  i5620.mass = i5621[5]
  i5620.drag = i5621[6]
  i5620.angularDrag = i5621[7]
  i5620.gravityScale = i5621[8]
  i5620.collisionDetectionMode = i5621[9]
  i5620.sleepMode = i5621[10]
  i5620.constraints = i5621[11]
  return i5620
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i5622 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i5623 = data
  request.r(i5623[0], i5623[1], 0, i5622, 'm_FirstSelected')
  i5622.m_sendNavigationEvents = !!i5623[2]
  i5622.m_DragThreshold = i5623[3]
  return i5622
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i5624 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i5625 = data
  i5624.m_HorizontalAxis = i5625[0]
  i5624.m_VerticalAxis = i5625[1]
  i5624.m_SubmitButton = i5625[2]
  i5624.m_CancelButton = i5625[3]
  i5624.m_InputActionsPerSecond = i5625[4]
  i5624.m_RepeatDelay = i5625[5]
  i5624.m_ForceModuleActive = !!i5625[6]
  i5624.m_SendPointerHoverToParent = !!i5625[7]
  return i5624
}

Deserializers["PlayableSettings"] = function (request, data, root) {
  var i5626 = root || request.c( 'PlayableSettings' )
  var i5627 = data
  i5626.m_SkipMainMenu = !!i5627[0]
  i5626.m_UseCTAScreen = !!i5627[1]
  i5626.m_EndcardActivationSendsToStore = !!i5627[2]
  i5626.m_ShowEndcardAfterXTaps = !!i5627[3]
  i5626.m_TapsBeforeShowingEndcard = i5627[4]
  return i5626
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i5628 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i5629 = data
  i5628.ambientIntensity = i5629[0]
  i5628.reflectionIntensity = i5629[1]
  i5628.ambientMode = i5629[2]
  i5628.ambientLight = new pc.Color(i5629[3], i5629[4], i5629[5], i5629[6])
  i5628.ambientSkyColor = new pc.Color(i5629[7], i5629[8], i5629[9], i5629[10])
  i5628.ambientGroundColor = new pc.Color(i5629[11], i5629[12], i5629[13], i5629[14])
  i5628.ambientEquatorColor = new pc.Color(i5629[15], i5629[16], i5629[17], i5629[18])
  i5628.fogColor = new pc.Color(i5629[19], i5629[20], i5629[21], i5629[22])
  i5628.fogEndDistance = i5629[23]
  i5628.fogStartDistance = i5629[24]
  i5628.fogDensity = i5629[25]
  i5628.fog = !!i5629[26]
  request.r(i5629[27], i5629[28], 0, i5628, 'skybox')
  i5628.fogMode = i5629[29]
  var i5631 = i5629[30]
  var i5630 = []
  for(var i = 0; i < i5631.length; i += 1) {
    i5630.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i5631[i + 0]) );
  }
  i5628.lightmaps = i5630
  i5628.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i5629[31], i5628.lightProbes)
  i5628.lightmapsMode = i5629[32]
  i5628.mixedBakeMode = i5629[33]
  i5628.environmentLightingMode = i5629[34]
  i5628.ambientProbe = new pc.SphericalHarmonicsL2(i5629[35])
  i5628.referenceAmbientProbe = new pc.SphericalHarmonicsL2(i5629[36])
  i5628.useReferenceAmbientProbe = !!i5629[37]
  request.r(i5629[38], i5629[39], 0, i5628, 'customReflection')
  request.r(i5629[40], i5629[41], 0, i5628, 'defaultReflection')
  i5628.defaultReflectionMode = i5629[42]
  i5628.defaultReflectionResolution = i5629[43]
  i5628.sunLightObjectId = i5629[44]
  i5628.pixelLightCount = i5629[45]
  i5628.defaultReflectionHDR = !!i5629[46]
  i5628.hasLightDataAsset = !!i5629[47]
  i5628.hasManualGenerate = !!i5629[48]
  return i5628
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i5634 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i5635 = data
  request.r(i5635[0], i5635[1], 0, i5634, 'lightmapColor')
  request.r(i5635[2], i5635[3], 0, i5634, 'lightmapDirection')
  request.r(i5635[4], i5635[5], 0, i5634, 'shadowMask')
  return i5634
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i5636 = root || new UnityEngine.LightProbes()
  var i5637 = data
  return i5636
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i5644 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i5645 = data
  var i5647 = i5645[0]
  var i5646 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i5647.length; i += 1) {
    i5646.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i5647[i + 0]));
  }
  i5644.ShaderCompilationErrors = i5646
  i5644.name = i5645[1]
  i5644.guid = i5645[2]
  var i5649 = i5645[3]
  var i5648 = []
  for(var i = 0; i < i5649.length; i += 1) {
    i5648.push( i5649[i + 0] );
  }
  i5644.shaderDefinedKeywords = i5648
  var i5651 = i5645[4]
  var i5650 = []
  for(var i = 0; i < i5651.length; i += 1) {
    i5650.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i5651[i + 0]) );
  }
  i5644.passes = i5650
  var i5653 = i5645[5]
  var i5652 = []
  for(var i = 0; i < i5653.length; i += 1) {
    i5652.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i5653[i + 0]) );
  }
  i5644.usePasses = i5652
  var i5655 = i5645[6]
  var i5654 = []
  for(var i = 0; i < i5655.length; i += 1) {
    i5654.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i5655[i + 0]) );
  }
  i5644.defaultParameterValues = i5654
  request.r(i5645[7], i5645[8], 0, i5644, 'unityFallbackShader')
  i5644.readDepth = !!i5645[9]
  i5644.hasDepthOnlyPass = !!i5645[10]
  i5644.isCreatedByShaderGraph = !!i5645[11]
  i5644.disableBatching = !!i5645[12]
  i5644.compiled = !!i5645[13]
  return i5644
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i5658 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i5659 = data
  i5658.shaderName = i5659[0]
  i5658.errorMessage = i5659[1]
  return i5658
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i5664 = root || new pc.UnityShaderPass()
  var i5665 = data
  i5664.id = i5665[0]
  i5664.subShaderIndex = i5665[1]
  i5664.name = i5665[2]
  i5664.passType = i5665[3]
  i5664.grabPassTextureName = i5665[4]
  i5664.usePass = !!i5665[5]
  i5664.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5665[6], i5664.zTest)
  i5664.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5665[7], i5664.zWrite)
  i5664.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5665[8], i5664.culling)
  i5664.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i5665[9], i5664.blending)
  i5664.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i5665[10], i5664.alphaBlending)
  i5664.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5665[11], i5664.colorWriteMask)
  i5664.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5665[12], i5664.offsetUnits)
  i5664.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5665[13], i5664.offsetFactor)
  i5664.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5665[14], i5664.stencilRef)
  i5664.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5665[15], i5664.stencilReadMask)
  i5664.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5665[16], i5664.stencilWriteMask)
  i5664.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i5665[17], i5664.stencilOp)
  i5664.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i5665[18], i5664.stencilOpFront)
  i5664.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i5665[19], i5664.stencilOpBack)
  var i5667 = i5665[20]
  var i5666 = []
  for(var i = 0; i < i5667.length; i += 1) {
    i5666.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i5667[i + 0]) );
  }
  i5664.tags = i5666
  var i5669 = i5665[21]
  var i5668 = []
  for(var i = 0; i < i5669.length; i += 1) {
    i5668.push( i5669[i + 0] );
  }
  i5664.passDefinedKeywords = i5668
  var i5671 = i5665[22]
  var i5670 = []
  for(var i = 0; i < i5671.length; i += 1) {
    i5670.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i5671[i + 0]) );
  }
  i5664.passDefinedKeywordGroups = i5670
  var i5673 = i5665[23]
  var i5672 = []
  for(var i = 0; i < i5673.length; i += 1) {
    i5672.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i5673[i + 0]) );
  }
  i5664.variants = i5672
  var i5675 = i5665[24]
  var i5674 = []
  for(var i = 0; i < i5675.length; i += 1) {
    i5674.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i5675[i + 0]) );
  }
  i5664.excludedVariants = i5674
  i5664.hasDepthReader = !!i5665[25]
  return i5664
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i5676 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i5677 = data
  i5676.val = i5677[0]
  i5676.name = i5677[1]
  return i5676
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i5678 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i5679 = data
  i5678.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5679[0], i5678.src)
  i5678.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5679[1], i5678.dst)
  i5678.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5679[2], i5678.op)
  return i5678
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i5680 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i5681 = data
  i5680.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5681[0], i5680.pass)
  i5680.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5681[1], i5680.fail)
  i5680.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5681[2], i5680.zFail)
  i5680.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5681[3], i5680.comp)
  return i5680
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i5684 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i5685 = data
  i5684.name = i5685[0]
  i5684.value = i5685[1]
  return i5684
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i5688 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i5689 = data
  var i5691 = i5689[0]
  var i5690 = []
  for(var i = 0; i < i5691.length; i += 1) {
    i5690.push( i5691[i + 0] );
  }
  i5688.keywords = i5690
  i5688.hasDiscard = !!i5689[1]
  return i5688
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i5694 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i5695 = data
  i5694.passId = i5695[0]
  i5694.subShaderIndex = i5695[1]
  var i5697 = i5695[2]
  var i5696 = []
  for(var i = 0; i < i5697.length; i += 1) {
    i5696.push( i5697[i + 0] );
  }
  i5694.keywords = i5696
  i5694.vertexProgram = i5695[3]
  i5694.fragmentProgram = i5695[4]
  i5694.exportedForWebGl2 = !!i5695[5]
  i5694.readDepth = !!i5695[6]
  return i5694
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i5700 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i5701 = data
  request.r(i5701[0], i5701[1], 0, i5700, 'shader')
  i5700.pass = i5701[2]
  return i5700
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i5704 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i5705 = data
  i5704.name = i5705[0]
  i5704.type = i5705[1]
  i5704.value = new pc.Vec4( i5705[2], i5705[3], i5705[4], i5705[5] )
  i5704.textureValue = i5705[6]
  i5704.shaderPropertyFlag = i5705[7]
  return i5704
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i5706 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i5707 = data
  i5706.name = i5707[0]
  request.r(i5707[1], i5707[2], 0, i5706, 'texture')
  i5706.aabb = i5707[3]
  i5706.vertices = i5707[4]
  i5706.triangles = i5707[5]
  i5706.textureRect = UnityEngine.Rect.MinMaxRect(i5707[6], i5707[7], i5707[8], i5707[9])
  i5706.packedRect = UnityEngine.Rect.MinMaxRect(i5707[10], i5707[11], i5707[12], i5707[13])
  i5706.border = new pc.Vec4( i5707[14], i5707[15], i5707[16], i5707[17] )
  i5706.transparency = i5707[18]
  i5706.bounds = i5707[19]
  i5706.pixelsPerUnit = i5707[20]
  i5706.textureWidth = i5707[21]
  i5706.textureHeight = i5707[22]
  i5706.nativeSize = new pc.Vec2( i5707[23], i5707[24] )
  i5706.pivot = new pc.Vec2( i5707[25], i5707[26] )
  i5706.textureRectOffset = new pc.Vec2( i5707[27], i5707[28] )
  return i5706
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i5708 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i5709 = data
  i5708.name = i5709[0]
  return i5708
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i5710 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i5711 = data
  i5710.name = i5711[0]
  i5710.wrapMode = i5711[1]
  i5710.isLooping = !!i5711[2]
  i5710.length = i5711[3]
  var i5713 = i5711[4]
  var i5712 = []
  for(var i = 0; i < i5713.length; i += 1) {
    i5712.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i5713[i + 0]) );
  }
  i5710.curves = i5712
  var i5715 = i5711[5]
  var i5714 = []
  for(var i = 0; i < i5715.length; i += 1) {
    i5714.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i5715[i + 0]) );
  }
  i5710.events = i5714
  i5710.halfPrecision = !!i5711[6]
  i5710._frameRate = i5711[7]
  i5710.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i5711[8], i5710.localBounds)
  i5710.hasMuscleCurves = !!i5711[9]
  var i5717 = i5711[10]
  var i5716 = []
  for(var i = 0; i < i5717.length; i += 1) {
    i5716.push( i5717[i + 0] );
  }
  i5710.clipMuscleConstant = i5716
  i5710.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i5711[11], i5710.clipBindingConstant)
  return i5710
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i5720 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i5721 = data
  i5720.path = i5721[0]
  i5720.hash = i5721[1]
  i5720.componentType = i5721[2]
  i5720.property = i5721[3]
  i5720.keys = i5721[4]
  var i5723 = i5721[5]
  var i5722 = []
  for(var i = 0; i < i5723.length; i += 1) {
    i5722.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i5723[i + 0]) );
  }
  i5720.objectReferenceKeys = i5722
  return i5720
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i5726 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i5727 = data
  i5726.time = i5727[0]
  request.r(i5727[1], i5727[2], 0, i5726, 'value')
  return i5726
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i5730 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i5731 = data
  i5730.functionName = i5731[0]
  i5730.floatParameter = i5731[1]
  i5730.intParameter = i5731[2]
  i5730.stringParameter = i5731[3]
  request.r(i5731[4], i5731[5], 0, i5730, 'objectReferenceParameter')
  i5730.time = i5731[6]
  return i5730
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i5732 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i5733 = data
  i5732.center = new pc.Vec3( i5733[0], i5733[1], i5733[2] )
  i5732.extends = new pc.Vec3( i5733[3], i5733[4], i5733[5] )
  return i5732
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i5736 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i5737 = data
  var i5739 = i5737[0]
  var i5738 = []
  for(var i = 0; i < i5739.length; i += 1) {
    i5738.push( i5739[i + 0] );
  }
  i5736.genericBindings = i5738
  var i5741 = i5737[1]
  var i5740 = []
  for(var i = 0; i < i5741.length; i += 1) {
    i5740.push( i5741[i + 0] );
  }
  i5736.pptrCurveMapping = i5740
  return i5736
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i5742 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i5743 = data
  i5742.name = i5743[0]
  i5742.ascent = i5743[1]
  i5742.originalLineHeight = i5743[2]
  i5742.fontSize = i5743[3]
  var i5745 = i5743[4]
  var i5744 = []
  for(var i = 0; i < i5745.length; i += 1) {
    i5744.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i5745[i + 0]) );
  }
  i5742.characterInfo = i5744
  request.r(i5743[5], i5743[6], 0, i5742, 'texture')
  i5742.originalFontSize = i5743[7]
  return i5742
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i5748 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i5749 = data
  i5748.index = i5749[0]
  i5748.advance = i5749[1]
  i5748.bearing = i5749[2]
  i5748.glyphWidth = i5749[3]
  i5748.glyphHeight = i5749[4]
  i5748.minX = i5749[5]
  i5748.maxX = i5749[6]
  i5748.minY = i5749[7]
  i5748.maxY = i5749[8]
  i5748.uvBottomLeftX = i5749[9]
  i5748.uvBottomLeftY = i5749[10]
  i5748.uvBottomRightX = i5749[11]
  i5748.uvBottomRightY = i5749[12]
  i5748.uvTopLeftX = i5749[13]
  i5748.uvTopLeftY = i5749[14]
  i5748.uvTopRightX = i5749[15]
  i5748.uvTopRightY = i5749[16]
  return i5748
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i5750 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i5751 = data
  i5750.name = i5751[0]
  var i5753 = i5751[1]
  var i5752 = []
  for(var i = 0; i < i5753.length; i += 1) {
    i5752.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i5753[i + 0]) );
  }
  i5750.layers = i5752
  var i5755 = i5751[2]
  var i5754 = []
  for(var i = 0; i < i5755.length; i += 1) {
    i5754.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i5755[i + 0]) );
  }
  i5750.parameters = i5754
  i5750.animationClips = i5751[3]
  i5750.avatarUnsupported = i5751[4]
  return i5750
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i5758 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i5759 = data
  i5758.name = i5759[0]
  i5758.defaultWeight = i5759[1]
  i5758.blendingMode = i5759[2]
  i5758.avatarMask = i5759[3]
  i5758.syncedLayerIndex = i5759[4]
  i5758.syncedLayerAffectsTiming = !!i5759[5]
  i5758.syncedLayers = i5759[6]
  i5758.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i5759[7], i5758.stateMachine)
  return i5758
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i5760 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i5761 = data
  i5760.id = i5761[0]
  i5760.name = i5761[1]
  i5760.path = i5761[2]
  var i5763 = i5761[3]
  var i5762 = []
  for(var i = 0; i < i5763.length; i += 1) {
    i5762.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i5763[i + 0]) );
  }
  i5760.states = i5762
  var i5765 = i5761[4]
  var i5764 = []
  for(var i = 0; i < i5765.length; i += 1) {
    i5764.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i5765[i + 0]) );
  }
  i5760.machines = i5764
  var i5767 = i5761[5]
  var i5766 = []
  for(var i = 0; i < i5767.length; i += 1) {
    i5766.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i5767[i + 0]) );
  }
  i5760.entryStateTransitions = i5766
  var i5769 = i5761[6]
  var i5768 = []
  for(var i = 0; i < i5769.length; i += 1) {
    i5768.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i5769[i + 0]) );
  }
  i5760.exitStateTransitions = i5768
  var i5771 = i5761[7]
  var i5770 = []
  for(var i = 0; i < i5771.length; i += 1) {
    i5770.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i5771[i + 0]) );
  }
  i5760.anyStateTransitions = i5770
  i5760.defaultStateId = i5761[8]
  return i5760
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i5774 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i5775 = data
  i5774.id = i5775[0]
  i5774.name = i5775[1]
  i5774.cycleOffset = i5775[2]
  i5774.cycleOffsetParameter = i5775[3]
  i5774.cycleOffsetParameterActive = !!i5775[4]
  i5774.mirror = !!i5775[5]
  i5774.mirrorParameter = i5775[6]
  i5774.mirrorParameterActive = !!i5775[7]
  i5774.motionId = i5775[8]
  i5774.nameHash = i5775[9]
  i5774.fullPathHash = i5775[10]
  i5774.speed = i5775[11]
  i5774.speedParameter = i5775[12]
  i5774.speedParameterActive = !!i5775[13]
  i5774.tag = i5775[14]
  i5774.tagHash = i5775[15]
  i5774.writeDefaultValues = !!i5775[16]
  var i5777 = i5775[17]
  var i5776 = []
  for(var i = 0; i < i5777.length; i += 2) {
  request.r(i5777[i + 0], i5777[i + 1], 2, i5776, '')
  }
  i5774.behaviours = i5776
  var i5779 = i5775[18]
  var i5778 = []
  for(var i = 0; i < i5779.length; i += 1) {
    i5778.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i5779[i + 0]) );
  }
  i5774.transitions = i5778
  return i5774
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i5784 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i5785 = data
  i5784.fullPath = i5785[0]
  i5784.canTransitionToSelf = !!i5785[1]
  i5784.duration = i5785[2]
  i5784.exitTime = i5785[3]
  i5784.hasExitTime = !!i5785[4]
  i5784.hasFixedDuration = !!i5785[5]
  i5784.interruptionSource = i5785[6]
  i5784.offset = i5785[7]
  i5784.orderedInterruption = !!i5785[8]
  i5784.destinationStateId = i5785[9]
  i5784.isExit = !!i5785[10]
  i5784.mute = !!i5785[11]
  i5784.solo = !!i5785[12]
  var i5787 = i5785[13]
  var i5786 = []
  for(var i = 0; i < i5787.length; i += 1) {
    i5786.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i5787[i + 0]) );
  }
  i5784.conditions = i5786
  return i5784
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i5790 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i5791 = data
  i5790.mode = i5791[0]
  i5790.parameter = i5791[1]
  i5790.threshold = i5791[2]
  return i5790
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i5796 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i5797 = data
  i5796.destinationStateId = i5797[0]
  i5796.isExit = !!i5797[1]
  i5796.mute = !!i5797[2]
  i5796.solo = !!i5797[3]
  var i5799 = i5797[4]
  var i5798 = []
  for(var i = 0; i < i5799.length; i += 1) {
    i5798.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i5799[i + 0]) );
  }
  i5796.conditions = i5798
  return i5796
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i5802 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i5803 = data
  i5802.defaultBool = !!i5803[0]
  i5802.defaultFloat = i5803[1]
  i5802.defaultInt = i5803[2]
  i5802.name = i5803[3]
  i5802.nameHash = i5803[4]
  i5802.type = i5803[5]
  return i5802
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i5804 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i5805 = data
  i5804.name = i5805[0]
  i5804.bytes64 = i5805[1]
  i5804.data = i5805[2]
  return i5804
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i5806 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i5807 = data
  request.r(i5807[0], i5807[1], 0, i5806, 'atlas')
  i5806.normalStyle = i5807[2]
  i5806.normalSpacingOffset = i5807[3]
  i5806.boldStyle = i5807[4]
  i5806.boldSpacing = i5807[5]
  i5806.italicStyle = i5807[6]
  i5806.tabSize = i5807[7]
  i5806.hashCode = i5807[8]
  request.r(i5807[9], i5807[10], 0, i5806, 'material')
  i5806.materialHashCode = i5807[11]
  i5806.m_Version = i5807[12]
  i5806.m_SourceFontFileGUID = i5807[13]
  request.r(i5807[14], i5807[15], 0, i5806, 'm_SourceFontFile_EditorRef')
  request.r(i5807[16], i5807[17], 0, i5806, 'm_SourceFontFile')
  i5806.m_AtlasPopulationMode = i5807[18]
  i5806.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i5807[19], i5806.m_FaceInfo)
  var i5809 = i5807[20]
  var i5808 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i5809.length; i += 1) {
    i5808.add(request.d('UnityEngine.TextCore.Glyph', i5809[i + 0]));
  }
  i5806.m_GlyphTable = i5808
  var i5811 = i5807[21]
  var i5810 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i5811.length; i += 1) {
    i5810.add(request.d('TMPro.TMP_Character', i5811[i + 0]));
  }
  i5806.m_CharacterTable = i5810
  var i5813 = i5807[22]
  var i5812 = []
  for(var i = 0; i < i5813.length; i += 2) {
  request.r(i5813[i + 0], i5813[i + 1], 2, i5812, '')
  }
  i5806.m_AtlasTextures = i5812
  i5806.m_AtlasTextureIndex = i5807[23]
  i5806.m_IsMultiAtlasTexturesEnabled = !!i5807[24]
  i5806.m_ClearDynamicDataOnBuild = !!i5807[25]
  var i5815 = i5807[26]
  var i5814 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i5815.length; i += 1) {
    i5814.add(request.d('UnityEngine.TextCore.GlyphRect', i5815[i + 0]));
  }
  i5806.m_UsedGlyphRects = i5814
  var i5817 = i5807[27]
  var i5816 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i5817.length; i += 1) {
    i5816.add(request.d('UnityEngine.TextCore.GlyphRect', i5817[i + 0]));
  }
  i5806.m_FreeGlyphRects = i5816
  i5806.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i5807[28], i5806.m_fontInfo)
  i5806.m_AtlasWidth = i5807[29]
  i5806.m_AtlasHeight = i5807[30]
  i5806.m_AtlasPadding = i5807[31]
  i5806.m_AtlasRenderMode = i5807[32]
  var i5819 = i5807[33]
  var i5818 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i5819.length; i += 1) {
    i5818.add(request.d('TMPro.TMP_Glyph', i5819[i + 0]));
  }
  i5806.m_glyphInfoList = i5818
  i5806.m_KerningTable = request.d('TMPro.KerningTable', i5807[34], i5806.m_KerningTable)
  i5806.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i5807[35], i5806.m_FontFeatureTable)
  var i5821 = i5807[36]
  var i5820 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i5821.length; i += 2) {
  request.r(i5821[i + 0], i5821[i + 1], 1, i5820, '')
  }
  i5806.fallbackFontAssets = i5820
  var i5823 = i5807[37]
  var i5822 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i5823.length; i += 2) {
  request.r(i5823[i + 0], i5823[i + 1], 1, i5822, '')
  }
  i5806.m_FallbackFontAssetTable = i5822
  i5806.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i5807[38], i5806.m_CreationSettings)
  var i5825 = i5807[39]
  var i5824 = []
  for(var i = 0; i < i5825.length; i += 1) {
    i5824.push( request.d('TMPro.TMP_FontWeightPair', i5825[i + 0]) );
  }
  i5806.m_FontWeightTable = i5824
  var i5827 = i5807[40]
  var i5826 = []
  for(var i = 0; i < i5827.length; i += 1) {
    i5826.push( request.d('TMPro.TMP_FontWeightPair', i5827[i + 0]) );
  }
  i5806.fontWeights = i5826
  return i5806
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i5828 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i5829 = data
  i5828.m_FaceIndex = i5829[0]
  i5828.m_FamilyName = i5829[1]
  i5828.m_StyleName = i5829[2]
  i5828.m_PointSize = i5829[3]
  i5828.m_Scale = i5829[4]
  i5828.m_UnitsPerEM = i5829[5]
  i5828.m_LineHeight = i5829[6]
  i5828.m_AscentLine = i5829[7]
  i5828.m_CapLine = i5829[8]
  i5828.m_MeanLine = i5829[9]
  i5828.m_Baseline = i5829[10]
  i5828.m_DescentLine = i5829[11]
  i5828.m_SuperscriptOffset = i5829[12]
  i5828.m_SuperscriptSize = i5829[13]
  i5828.m_SubscriptOffset = i5829[14]
  i5828.m_SubscriptSize = i5829[15]
  i5828.m_UnderlineOffset = i5829[16]
  i5828.m_UnderlineThickness = i5829[17]
  i5828.m_StrikethroughOffset = i5829[18]
  i5828.m_StrikethroughThickness = i5829[19]
  i5828.m_TabWidth = i5829[20]
  return i5828
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i5832 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i5833 = data
  i5832.m_Index = i5833[0]
  i5832.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i5833[1], i5832.m_Metrics)
  i5832.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i5833[2], i5832.m_GlyphRect)
  i5832.m_Scale = i5833[3]
  i5832.m_AtlasIndex = i5833[4]
  i5832.m_ClassDefinitionType = i5833[5]
  return i5832
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i5834 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i5835 = data
  i5834.m_Width = i5835[0]
  i5834.m_Height = i5835[1]
  i5834.m_HorizontalBearingX = i5835[2]
  i5834.m_HorizontalBearingY = i5835[3]
  i5834.m_HorizontalAdvance = i5835[4]
  return i5834
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i5836 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i5837 = data
  i5836.m_X = i5837[0]
  i5836.m_Y = i5837[1]
  i5836.m_Width = i5837[2]
  i5836.m_Height = i5837[3]
  return i5836
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i5840 = root || request.c( 'TMPro.TMP_Character' )
  var i5841 = data
  i5840.m_ElementType = i5841[0]
  i5840.m_Unicode = i5841[1]
  i5840.m_GlyphIndex = i5841[2]
  i5840.m_Scale = i5841[3]
  return i5840
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i5846 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i5847 = data
  i5846.Name = i5847[0]
  i5846.PointSize = i5847[1]
  i5846.Scale = i5847[2]
  i5846.CharacterCount = i5847[3]
  i5846.LineHeight = i5847[4]
  i5846.Baseline = i5847[5]
  i5846.Ascender = i5847[6]
  i5846.CapHeight = i5847[7]
  i5846.Descender = i5847[8]
  i5846.CenterLine = i5847[9]
  i5846.SuperscriptOffset = i5847[10]
  i5846.SubscriptOffset = i5847[11]
  i5846.SubSize = i5847[12]
  i5846.Underline = i5847[13]
  i5846.UnderlineThickness = i5847[14]
  i5846.strikethrough = i5847[15]
  i5846.strikethroughThickness = i5847[16]
  i5846.TabWidth = i5847[17]
  i5846.Padding = i5847[18]
  i5846.AtlasWidth = i5847[19]
  i5846.AtlasHeight = i5847[20]
  return i5846
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i5850 = root || request.c( 'TMPro.TMP_Glyph' )
  var i5851 = data
  i5850.id = i5851[0]
  i5850.x = i5851[1]
  i5850.y = i5851[2]
  i5850.width = i5851[3]
  i5850.height = i5851[4]
  i5850.xOffset = i5851[5]
  i5850.yOffset = i5851[6]
  i5850.xAdvance = i5851[7]
  i5850.scale = i5851[8]
  return i5850
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i5852 = root || request.c( 'TMPro.KerningTable' )
  var i5853 = data
  var i5855 = i5853[0]
  var i5854 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i5855.length; i += 1) {
    i5854.add(request.d('TMPro.KerningPair', i5855[i + 0]));
  }
  i5852.kerningPairs = i5854
  return i5852
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i5858 = root || request.c( 'TMPro.KerningPair' )
  var i5859 = data
  i5858.xOffset = i5859[0]
  i5858.m_FirstGlyph = i5859[1]
  i5858.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i5859[2], i5858.m_FirstGlyphAdjustments)
  i5858.m_SecondGlyph = i5859[3]
  i5858.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i5859[4], i5858.m_SecondGlyphAdjustments)
  i5858.m_IgnoreSpacingAdjustments = !!i5859[5]
  return i5858
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i5860 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i5861 = data
  var i5863 = i5861[0]
  var i5862 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i5863.length; i += 1) {
    i5862.add(request.d('TMPro.TMP_GlyphPairAdjustmentRecord', i5863[i + 0]));
  }
  i5860.m_GlyphPairAdjustmentRecords = i5862
  return i5860
}

Deserializers["TMPro.TMP_GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i5866 = root || request.c( 'TMPro.TMP_GlyphPairAdjustmentRecord' )
  var i5867 = data
  i5866.m_FirstAdjustmentRecord = request.d('TMPro.TMP_GlyphAdjustmentRecord', i5867[0], i5866.m_FirstAdjustmentRecord)
  i5866.m_SecondAdjustmentRecord = request.d('TMPro.TMP_GlyphAdjustmentRecord', i5867[1], i5866.m_SecondAdjustmentRecord)
  i5866.m_FeatureLookupFlags = i5867[2]
  return i5866
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i5870 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i5871 = data
  i5870.sourceFontFileName = i5871[0]
  i5870.sourceFontFileGUID = i5871[1]
  i5870.pointSizeSamplingMode = i5871[2]
  i5870.pointSize = i5871[3]
  i5870.padding = i5871[4]
  i5870.packingMode = i5871[5]
  i5870.atlasWidth = i5871[6]
  i5870.atlasHeight = i5871[7]
  i5870.characterSetSelectionMode = i5871[8]
  i5870.characterSequence = i5871[9]
  i5870.referencedFontAssetGUID = i5871[10]
  i5870.referencedTextAssetGUID = i5871[11]
  i5870.fontStyle = i5871[12]
  i5870.fontStyleModifier = i5871[13]
  i5870.renderMode = i5871[14]
  i5870.includeFontFeatures = !!i5871[15]
  return i5870
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i5874 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i5875 = data
  request.r(i5875[0], i5875[1], 0, i5874, 'regularTypeface')
  request.r(i5875[2], i5875[3], 0, i5874, 'italicTypeface')
  return i5874
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i5876 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i5877 = data
  i5876.useSafeMode = !!i5877[0]
  i5876.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i5877[1], i5876.safeModeOptions)
  i5876.timeScale = i5877[2]
  i5876.unscaledTimeScale = i5877[3]
  i5876.useSmoothDeltaTime = !!i5877[4]
  i5876.maxSmoothUnscaledTime = i5877[5]
  i5876.rewindCallbackMode = i5877[6]
  i5876.showUnityEditorReport = !!i5877[7]
  i5876.logBehaviour = i5877[8]
  i5876.drawGizmos = !!i5877[9]
  i5876.defaultRecyclable = !!i5877[10]
  i5876.defaultAutoPlay = i5877[11]
  i5876.defaultUpdateType = i5877[12]
  i5876.defaultTimeScaleIndependent = !!i5877[13]
  i5876.defaultEaseType = i5877[14]
  i5876.defaultEaseOvershootOrAmplitude = i5877[15]
  i5876.defaultEasePeriod = i5877[16]
  i5876.defaultAutoKill = !!i5877[17]
  i5876.defaultLoopType = i5877[18]
  i5876.debugMode = !!i5877[19]
  i5876.debugStoreTargetId = !!i5877[20]
  i5876.showPreviewPanel = !!i5877[21]
  i5876.storeSettingsLocation = i5877[22]
  i5876.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i5877[23], i5876.modules)
  i5876.createASMDEF = !!i5877[24]
  i5876.showPlayingTweens = !!i5877[25]
  i5876.showPausedTweens = !!i5877[26]
  return i5876
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i5878 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i5879 = data
  i5878.logBehaviour = i5879[0]
  i5878.nestedTweenFailureBehaviour = i5879[1]
  return i5878
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i5880 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i5881 = data
  i5880.showPanel = !!i5881[0]
  i5880.audioEnabled = !!i5881[1]
  i5880.physicsEnabled = !!i5881[2]
  i5880.physics2DEnabled = !!i5881[3]
  i5880.spriteEnabled = !!i5881[4]
  i5880.uiEnabled = !!i5881[5]
  i5880.textMeshProEnabled = !!i5881[6]
  i5880.tk2DEnabled = !!i5881[7]
  i5880.deAudioEnabled = !!i5881[8]
  i5880.deUnityExtendedEnabled = !!i5881[9]
  i5880.epoOutlineEnabled = !!i5881[10]
  return i5880
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i5882 = root || request.c( 'TMPro.TMP_Settings' )
  var i5883 = data
  i5882.m_enableWordWrapping = !!i5883[0]
  i5882.m_enableKerning = !!i5883[1]
  i5882.m_enableExtraPadding = !!i5883[2]
  i5882.m_enableTintAllSprites = !!i5883[3]
  i5882.m_enableParseEscapeCharacters = !!i5883[4]
  i5882.m_EnableRaycastTarget = !!i5883[5]
  i5882.m_GetFontFeaturesAtRuntime = !!i5883[6]
  i5882.m_missingGlyphCharacter = i5883[7]
  i5882.m_warningsDisabled = !!i5883[8]
  request.r(i5883[9], i5883[10], 0, i5882, 'm_defaultFontAsset')
  i5882.m_defaultFontAssetPath = i5883[11]
  i5882.m_defaultFontSize = i5883[12]
  i5882.m_defaultAutoSizeMinRatio = i5883[13]
  i5882.m_defaultAutoSizeMaxRatio = i5883[14]
  i5882.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i5883[15], i5883[16] )
  i5882.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i5883[17], i5883[18] )
  i5882.m_autoSizeTextContainer = !!i5883[19]
  i5882.m_IsTextObjectScaleStatic = !!i5883[20]
  var i5885 = i5883[21]
  var i5884 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i5885.length; i += 2) {
  request.r(i5885[i + 0], i5885[i + 1], 1, i5884, '')
  }
  i5882.m_fallbackFontAssets = i5884
  i5882.m_matchMaterialPreset = !!i5883[22]
  request.r(i5883[23], i5883[24], 0, i5882, 'm_defaultSpriteAsset')
  i5882.m_defaultSpriteAssetPath = i5883[25]
  i5882.m_enableEmojiSupport = !!i5883[26]
  i5882.m_MissingCharacterSpriteUnicode = i5883[27]
  i5882.m_defaultColorGradientPresetsPath = i5883[28]
  request.r(i5883[29], i5883[30], 0, i5882, 'm_defaultStyleSheet')
  i5882.m_StyleSheetsResourcePath = i5883[31]
  request.r(i5883[32], i5883[33], 0, i5882, 'm_leadingCharacters')
  request.r(i5883[34], i5883[35], 0, i5882, 'm_followingCharacters')
  i5882.m_UseModernHangulLineBreakingRules = !!i5883[36]
  return i5882
}

Deserializers["TMPro.TMP_GlyphAdjustmentRecord"] = function (request, data, root) {
  var i5886 = root || request.c( 'TMPro.TMP_GlyphAdjustmentRecord' )
  var i5887 = data
  i5886.m_GlyphIndex = i5887[0]
  i5886.m_GlyphValueRecord = request.d('TMPro.TMP_GlyphValueRecord', i5887[1], i5886.m_GlyphValueRecord)
  return i5886
}

Deserializers["TMPro.TMP_GlyphValueRecord"] = function (request, data, root) {
  var i5888 = root || request.c( 'TMPro.TMP_GlyphValueRecord' )
  var i5889 = data
  i5888.m_XPlacement = i5889[0]
  i5888.m_YPlacement = i5889[1]
  i5888.m_XAdvance = i5889[2]
  i5888.m_YAdvance = i5889[3]
  return i5888
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i5890 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i5891 = data
  request.r(i5891[0], i5891[1], 0, i5890, 'spriteSheet')
  var i5893 = i5891[2]
  var i5892 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i5893.length; i += 1) {
    i5892.add(request.d('TMPro.TMP_Sprite', i5893[i + 0]));
  }
  i5890.spriteInfoList = i5892
  var i5895 = i5891[3]
  var i5894 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i5895.length; i += 2) {
  request.r(i5895[i + 0], i5895[i + 1], 1, i5894, '')
  }
  i5890.fallbackSpriteAssets = i5894
  i5890.hashCode = i5891[4]
  request.r(i5891[5], i5891[6], 0, i5890, 'material')
  i5890.materialHashCode = i5891[7]
  i5890.m_Version = i5891[8]
  i5890.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i5891[9], i5890.m_FaceInfo)
  var i5897 = i5891[10]
  var i5896 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i5897.length; i += 1) {
    i5896.add(request.d('TMPro.TMP_SpriteCharacter', i5897[i + 0]));
  }
  i5890.m_SpriteCharacterTable = i5896
  var i5899 = i5891[11]
  var i5898 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i5899.length; i += 1) {
    i5898.add(request.d('TMPro.TMP_SpriteGlyph', i5899[i + 0]));
  }
  i5890.m_SpriteGlyphTable = i5898
  return i5890
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i5902 = root || request.c( 'TMPro.TMP_Sprite' )
  var i5903 = data
  i5902.name = i5903[0]
  i5902.hashCode = i5903[1]
  i5902.unicode = i5903[2]
  i5902.pivot = new pc.Vec2( i5903[3], i5903[4] )
  request.r(i5903[5], i5903[6], 0, i5902, 'sprite')
  i5902.id = i5903[7]
  i5902.x = i5903[8]
  i5902.y = i5903[9]
  i5902.width = i5903[10]
  i5902.height = i5903[11]
  i5902.xOffset = i5903[12]
  i5902.yOffset = i5903[13]
  i5902.xAdvance = i5903[14]
  i5902.scale = i5903[15]
  return i5902
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i5908 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i5909 = data
  i5908.m_Name = i5909[0]
  i5908.m_HashCode = i5909[1]
  i5908.m_ElementType = i5909[2]
  i5908.m_Unicode = i5909[3]
  i5908.m_GlyphIndex = i5909[4]
  i5908.m_Scale = i5909[5]
  return i5908
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i5912 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i5913 = data
  request.r(i5913[0], i5913[1], 0, i5912, 'sprite')
  i5912.m_Index = i5913[2]
  i5912.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i5913[3], i5912.m_Metrics)
  i5912.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i5913[4], i5912.m_GlyphRect)
  i5912.m_Scale = i5913[5]
  i5912.m_AtlasIndex = i5913[6]
  i5912.m_ClassDefinitionType = i5913[7]
  return i5912
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i5914 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i5915 = data
  var i5917 = i5915[0]
  var i5916 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i5917.length; i += 1) {
    i5916.add(request.d('TMPro.TMP_Style', i5917[i + 0]));
  }
  i5914.m_StyleList = i5916
  return i5914
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i5920 = root || request.c( 'TMPro.TMP_Style' )
  var i5921 = data
  i5920.m_Name = i5921[0]
  i5920.m_HashCode = i5921[1]
  i5920.m_OpeningDefinition = i5921[2]
  i5920.m_ClosingDefinition = i5921[3]
  i5920.m_OpeningTagArray = i5921[4]
  i5920.m_ClosingTagArray = i5921[5]
  i5920.m_OpeningTagUnicodeArray = i5921[6]
  i5920.m_ClosingTagUnicodeArray = i5921[7]
  return i5920
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i5922 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i5923 = data
  var i5925 = i5923[0]
  var i5924 = []
  for(var i = 0; i < i5925.length; i += 1) {
    i5924.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i5925[i + 0]) );
  }
  i5922.files = i5924
  i5922.componentToPrefabIds = i5923[1]
  return i5922
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i5928 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i5929 = data
  i5928.path = i5929[0]
  request.r(i5929[1], i5929[2], 0, i5928, 'unityObject')
  return i5928
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i5930 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i5931 = data
  var i5933 = i5931[0]
  var i5932 = []
  for(var i = 0; i < i5933.length; i += 1) {
    i5932.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i5933[i + 0]) );
  }
  i5930.scriptsExecutionOrder = i5932
  var i5935 = i5931[1]
  var i5934 = []
  for(var i = 0; i < i5935.length; i += 1) {
    i5934.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i5935[i + 0]) );
  }
  i5930.sortingLayers = i5934
  var i5937 = i5931[2]
  var i5936 = []
  for(var i = 0; i < i5937.length; i += 1) {
    i5936.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i5937[i + 0]) );
  }
  i5930.cullingLayers = i5936
  i5930.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i5931[3], i5930.timeSettings)
  i5930.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i5931[4], i5930.physicsSettings)
  i5930.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i5931[5], i5930.physics2DSettings)
  i5930.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i5931[6], i5930.qualitySettings)
  i5930.enableRealtimeShadows = !!i5931[7]
  i5930.enableAutoInstancing = !!i5931[8]
  i5930.enableStaticBatching = !!i5931[9]
  i5930.enableDynamicBatching = !!i5931[10]
  i5930.lightmapEncodingQuality = i5931[11]
  i5930.desiredColorSpace = i5931[12]
  var i5939 = i5931[13]
  var i5938 = []
  for(var i = 0; i < i5939.length; i += 1) {
    i5938.push( i5939[i + 0] );
  }
  i5930.allTags = i5938
  return i5930
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i5942 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i5943 = data
  i5942.name = i5943[0]
  i5942.value = i5943[1]
  return i5942
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i5946 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i5947 = data
  i5946.id = i5947[0]
  i5946.name = i5947[1]
  i5946.value = i5947[2]
  return i5946
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i5950 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i5951 = data
  i5950.id = i5951[0]
  i5950.name = i5951[1]
  return i5950
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i5952 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i5953 = data
  i5952.fixedDeltaTime = i5953[0]
  i5952.maximumDeltaTime = i5953[1]
  i5952.timeScale = i5953[2]
  i5952.maximumParticleTimestep = i5953[3]
  return i5952
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i5954 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i5955 = data
  i5954.gravity = new pc.Vec3( i5955[0], i5955[1], i5955[2] )
  i5954.defaultSolverIterations = i5955[3]
  i5954.bounceThreshold = i5955[4]
  i5954.autoSyncTransforms = !!i5955[5]
  i5954.autoSimulation = !!i5955[6]
  var i5957 = i5955[7]
  var i5956 = []
  for(var i = 0; i < i5957.length; i += 1) {
    i5956.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i5957[i + 0]) );
  }
  i5954.collisionMatrix = i5956
  return i5954
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i5960 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i5961 = data
  i5960.enabled = !!i5961[0]
  i5960.layerId = i5961[1]
  i5960.otherLayerId = i5961[2]
  return i5960
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i5962 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i5963 = data
  request.r(i5963[0], i5963[1], 0, i5962, 'material')
  i5962.gravity = new pc.Vec2( i5963[2], i5963[3] )
  i5962.positionIterations = i5963[4]
  i5962.velocityIterations = i5963[5]
  i5962.velocityThreshold = i5963[6]
  i5962.maxLinearCorrection = i5963[7]
  i5962.maxAngularCorrection = i5963[8]
  i5962.maxTranslationSpeed = i5963[9]
  i5962.maxRotationSpeed = i5963[10]
  i5962.baumgarteScale = i5963[11]
  i5962.baumgarteTOIScale = i5963[12]
  i5962.timeToSleep = i5963[13]
  i5962.linearSleepTolerance = i5963[14]
  i5962.angularSleepTolerance = i5963[15]
  i5962.defaultContactOffset = i5963[16]
  i5962.autoSimulation = !!i5963[17]
  i5962.queriesHitTriggers = !!i5963[18]
  i5962.queriesStartInColliders = !!i5963[19]
  i5962.callbacksOnDisable = !!i5963[20]
  i5962.reuseCollisionCallbacks = !!i5963[21]
  i5962.autoSyncTransforms = !!i5963[22]
  var i5965 = i5963[23]
  var i5964 = []
  for(var i = 0; i < i5965.length; i += 1) {
    i5964.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i5965[i + 0]) );
  }
  i5962.collisionMatrix = i5964
  return i5962
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i5968 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i5969 = data
  i5968.enabled = !!i5969[0]
  i5968.layerId = i5969[1]
  i5968.otherLayerId = i5969[2]
  return i5968
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i5970 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i5971 = data
  var i5973 = i5971[0]
  var i5972 = []
  for(var i = 0; i < i5973.length; i += 1) {
    i5972.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i5973[i + 0]) );
  }
  i5970.qualityLevels = i5972
  var i5975 = i5971[1]
  var i5974 = []
  for(var i = 0; i < i5975.length; i += 1) {
    i5974.push( i5975[i + 0] );
  }
  i5970.names = i5974
  i5970.shadows = i5971[2]
  i5970.anisotropicFiltering = i5971[3]
  i5970.antiAliasing = i5971[4]
  i5970.lodBias = i5971[5]
  i5970.shadowCascades = i5971[6]
  i5970.shadowDistance = i5971[7]
  i5970.shadowmaskMode = i5971[8]
  i5970.shadowProjection = i5971[9]
  i5970.shadowResolution = i5971[10]
  i5970.softParticles = !!i5971[11]
  i5970.softVegetation = !!i5971[12]
  i5970.activeColorSpace = i5971[13]
  i5970.desiredColorSpace = i5971[14]
  i5970.masterTextureLimit = i5971[15]
  i5970.maxQueuedFrames = i5971[16]
  i5970.particleRaycastBudget = i5971[17]
  i5970.pixelLightCount = i5971[18]
  i5970.realtimeReflectionProbes = !!i5971[19]
  i5970.shadowCascade2Split = i5971[20]
  i5970.shadowCascade4Split = new pc.Vec3( i5971[21], i5971[22], i5971[23] )
  i5970.streamingMipmapsActive = !!i5971[24]
  i5970.vSyncCount = i5971[25]
  i5970.asyncUploadBufferSize = i5971[26]
  i5970.asyncUploadTimeSlice = i5971[27]
  i5970.billboardsFaceCameraPosition = !!i5971[28]
  i5970.shadowNearPlaneOffset = i5971[29]
  i5970.streamingMipmapsMemoryBudget = i5971[30]
  i5970.maximumLODLevel = i5971[31]
  i5970.streamingMipmapsAddAllCameras = !!i5971[32]
  i5970.streamingMipmapsMaxLevelReduction = i5971[33]
  i5970.streamingMipmapsRenderersPerFrame = i5971[34]
  i5970.resolutionScalingFixedDPIFactor = i5971[35]
  i5970.streamingMipmapsMaxFileIORequests = i5971[36]
  i5970.currentQualityLevel = i5971[37]
  return i5970
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i5978 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i5979 = data
  i5978.xPlacement = i5979[0]
  i5978.yPlacement = i5979[1]
  i5978.xAdvance = i5979[2]
  i5978.yAdvance = i5979[3]
  return i5978
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"color":0,"sprite":4,"flipX":6,"flipY":7,"drawMode":8,"size":9,"tileMode":11,"adaptiveModeThreshold":12,"maskInteraction":13,"spriteSortPoint":14,"enabled":15,"sharedMaterial":16,"sharedMaterials":18,"receiveShadows":19,"shadowCastingMode":20,"sortingLayerID":21,"sortingOrder":22,"lightmapIndex":23,"lightmapSceneIndex":24,"lightmapScaleOffset":25,"lightProbeUsage":29,"reflectionProbeUsage":30},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D":{"usedByComposite":0,"autoTiling":1,"size":2,"edgeRadius":4,"enabled":5,"isTrigger":6,"usedByEffector":7,"density":8,"offset":9,"material":11},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.Animation":{"playAutomatically":0,"clip":1,"clips":3,"wrapMode":4,"enabled":5},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"mesh":0,"meshCount":2,"activeVertexStreamsCount":3,"alignment":4,"renderMode":5,"sortMode":6,"lengthScale":7,"velocityScale":8,"cameraVelocityScale":9,"normalDirection":10,"sortingFudge":11,"minParticleSize":12,"maxParticleSize":13,"pivot":14,"trailMaterial":17,"applyActiveColorSpace":19,"enabled":20,"sharedMaterial":21,"sharedMaterials":23,"receiveShadows":24,"shadowCastingMode":25,"sortingLayerID":26,"sortingOrder":27,"lightmapIndex":28,"lightmapSceneIndex":29,"lightmapScaleOffset":30,"lightProbeUsage":34,"reflectionProbeUsage":35},"Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D":{"bodyType":0,"material":1,"simulated":3,"useAutoMass":4,"mass":5,"drag":6,"angularDrag":7,"gravityScale":8,"collisionDetectionMode":9,"sleepMode":10,"constraints":11},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"referenceAmbientProbe":36,"useReferenceAmbientProbe":37,"customReflection":38,"defaultReflection":40,"defaultReflectionMode":42,"defaultReflectionResolution":43,"sunLightObjectId":44,"pixelLightCount":45,"defaultReflectionHDR":46,"hasLightDataAsset":47,"hasManualGenerate":48},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"lightmapEncodingQuality":11,"desiredColorSpace":12,"allTags":13},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"51":[52],"53":[52],"54":[52],"55":[52],"56":[52],"57":[52],"58":[59],"60":[32],"61":[62],"63":[62],"64":[62],"65":[62],"66":[62],"67":[62],"68":[62],"69":[42],"70":[42],"71":[42],"72":[42],"73":[42],"74":[42],"75":[42],"76":[42],"77":[42],"78":[42],"79":[42],"80":[42],"81":[42],"82":[32],"83":[84],"85":[86],"87":[86],"10":[9],"88":[89],"90":[3],"91":[89],"92":[9],"93":[9],"13":[10],"15":[14,9],"30":[9],"12":[10],"94":[9],"95":[9],"96":[9],"97":[9],"98":[9],"99":[9],"100":[9],"26":[9],"101":[9],"21":[14,9],"102":[9],"103":[9],"104":[9],"105":[9],"25":[14,9],"106":[9],"107":[43],"108":[43],"44":[43],"109":[43],"34":[32],"110":[32],"111":[112],"113":[32],"114":[9],"115":[84,9],"22":[9,14],"116":[9],"117":[14,9],"118":[84],"119":[14,9],"120":[9],"121":[89]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Transform","UnityEngine.SpriteRenderer","UnityEngine.Sprite","UnityEngine.Material","UnityEngine.BoxCollider2D","UnityEngine.MonoBehaviour","Food","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.Animation","UnityEngine.AnimationClip","UnityEngine.UI.Outline","UnityEngine.UI.Button","EndCardController","UnityEngine.UI.RawImage","TMPro.TextMeshProUGUI","TMPro.TMP_FontAsset","UnityEngine.Font","UnityEngine.UI.Text","UnityEngine.UI.Mask","UnityEngine.Animator","UnityEditor.Animations.AnimatorController","EndCardSetScale","UnityEngine.UI.AspectRatioFitter","UnityEngine.CanvasGroup","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.Physics2DRaycaster","GameManager","GrillPlacement","UnityEngine.GameObject","UnityEngine.AudioSource","UnityEngine.AudioClip","UnityEngine.ParticleSystem","UnityEngine.ParticleSystemRenderer","UnityEngine.Rigidbody2D","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","PlayableSettings","DG.Tweening.Core.DOTweenSettings","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.ConstantForce","UnityEngine.Rigidbody","UnityEngine.Joint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.FixedJoint","UnityEngine.CharacterJoint","UnityEngine.ConfigurableJoint","UnityEngine.CompositeCollider2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","UnityEngine.U2D.Animation.SpriteSkin","Unity.VisualScripting.ScriptMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Slider","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.PhysicsRaycaster","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","UnityEngine.U2D.PixelPerfectCamera","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.StateMachine"]

Deserializers.unityVersion = "2022.3.62f2";

Deserializers.productName = "Grill";

Deserializers.lunaInitializationTime = "03/21/2026 18:15:08";

Deserializers.lunaDaysRunning = "5.9";

Deserializers.lunaVersion = "7.1.0";

Deserializers.lunaSHA = "cf93782349542fe0b84ad13951a26809f8419628";

Deserializers.creativeName = "GRV_Playable_MixedFood";

Deserializers.lunaAppID = "34933";

Deserializers.projectId = "c5303fd6ea6c02041ade7920fc28f5a2";

Deserializers.packagesInfo = "com.unity.textmeshpro: 3.0.7\ncom.unity.timeline: 1.7.7\ncom.unity.ugui: 1.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "False";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "True";

Deserializers.runtimeAnalysisExcludedClassesCount = "1705";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4513";

Deserializers.runtimeAnalysisExcludedModules = "physics3d";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isReferenceAmbientProbeBaked = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "WebGL";

Deserializers.applicationIdentifier = "com.DefaultCompany.Grill";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = true;

Deserializers.buildID = "cf5292eb-259d-4776-bf74-d135ccab0575";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEditor","Recorder","RecorderWindow","RuntimeInit"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

