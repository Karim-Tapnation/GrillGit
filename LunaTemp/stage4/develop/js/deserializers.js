var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i598 = root || request.c( 'UnityEngine.JointSpring' )
  var i599 = data
  i598.spring = i599[0]
  i598.damper = i599[1]
  i598.targetPosition = i599[2]
  return i598
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i600 = root || request.c( 'UnityEngine.JointMotor' )
  var i601 = data
  i600.m_TargetVelocity = i601[0]
  i600.m_Force = i601[1]
  i600.m_FreeSpin = i601[2]
  return i600
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i602 = root || request.c( 'UnityEngine.JointLimits' )
  var i603 = data
  i602.m_Min = i603[0]
  i602.m_Max = i603[1]
  i602.m_Bounciness = i603[2]
  i602.m_BounceMinVelocity = i603[3]
  i602.m_ContactDistance = i603[4]
  i602.minBounce = i603[5]
  i602.maxBounce = i603[6]
  return i602
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i604 = root || request.c( 'UnityEngine.JointDrive' )
  var i605 = data
  i604.m_PositionSpring = i605[0]
  i604.m_PositionDamper = i605[1]
  i604.m_MaximumForce = i605[2]
  i604.m_UseAcceleration = i605[3]
  return i604
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i606 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i607 = data
  i606.m_Spring = i607[0]
  i606.m_Damper = i607[1]
  return i606
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i608 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i609 = data
  i608.m_Limit = i609[0]
  i608.m_Bounciness = i609[1]
  i608.m_ContactDistance = i609[2]
  return i608
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i610 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i611 = data
  i610.m_ExtremumSlip = i611[0]
  i610.m_ExtremumValue = i611[1]
  i610.m_AsymptoteSlip = i611[2]
  i610.m_AsymptoteValue = i611[3]
  i610.m_Stiffness = i611[4]
  return i610
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i612 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i613 = data
  i612.m_LowerAngle = i613[0]
  i612.m_UpperAngle = i613[1]
  return i612
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i614 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i615 = data
  i614.m_MotorSpeed = i615[0]
  i614.m_MaximumMotorTorque = i615[1]
  return i614
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i616 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i617 = data
  i616.m_DampingRatio = i617[0]
  i616.m_Frequency = i617[1]
  i616.m_Angle = i617[2]
  return i616
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i618 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i619 = data
  i618.m_LowerTranslation = i619[0]
  i618.m_UpperTranslation = i619[1]
  return i618
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i620 = root || new pc.UnityMaterial()
  var i621 = data
  i620.name = i621[0]
  request.r(i621[1], i621[2], 0, i620, 'shader')
  i620.renderQueue = i621[3]
  i620.enableInstancing = !!i621[4]
  var i623 = i621[5]
  var i622 = []
  for(var i = 0; i < i623.length; i += 1) {
    i622.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i623[i + 0]) );
  }
  i620.floatParameters = i622
  var i625 = i621[6]
  var i624 = []
  for(var i = 0; i < i625.length; i += 1) {
    i624.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i625[i + 0]) );
  }
  i620.colorParameters = i624
  var i627 = i621[7]
  var i626 = []
  for(var i = 0; i < i627.length; i += 1) {
    i626.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i627[i + 0]) );
  }
  i620.vectorParameters = i626
  var i629 = i621[8]
  var i628 = []
  for(var i = 0; i < i629.length; i += 1) {
    i628.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i629[i + 0]) );
  }
  i620.textureParameters = i628
  var i631 = i621[9]
  var i630 = []
  for(var i = 0; i < i631.length; i += 1) {
    i630.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i631[i + 0]) );
  }
  i620.materialFlags = i630
  return i620
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i634 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i635 = data
  i634.name = i635[0]
  i634.value = i635[1]
  return i634
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i638 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i639 = data
  i638.name = i639[0]
  i638.value = new pc.Color(i639[1], i639[2], i639[3], i639[4])
  return i638
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i642 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i643 = data
  i642.name = i643[0]
  i642.value = new pc.Vec4( i643[1], i643[2], i643[3], i643[4] )
  return i642
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i646 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i647 = data
  i646.name = i647[0]
  request.r(i647[1], i647[2], 0, i646, 'value')
  return i646
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i650 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i651 = data
  i650.name = i651[0]
  i650.enabled = !!i651[1]
  return i650
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i652 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i653 = data
  i652.name = i653[0]
  i652.width = i653[1]
  i652.height = i653[2]
  i652.mipmapCount = i653[3]
  i652.anisoLevel = i653[4]
  i652.filterMode = i653[5]
  i652.hdr = !!i653[6]
  i652.format = i653[7]
  i652.wrapMode = i653[8]
  i652.alphaIsTransparency = !!i653[9]
  i652.alphaSource = i653[10]
  i652.graphicsFormat = i653[11]
  i652.sRGBTexture = !!i653[12]
  i652.desiredColorSpace = i653[13]
  i652.wrapU = i653[14]
  i652.wrapV = i653[15]
  return i652
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i654 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i655 = data
  i654.position = new pc.Vec3( i655[0], i655[1], i655[2] )
  i654.scale = new pc.Vec3( i655[3], i655[4], i655[5] )
  i654.rotation = new pc.Quat(i655[6], i655[7], i655[8], i655[9])
  return i654
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i656 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i657 = data
  i656.color = new pc.Color(i657[0], i657[1], i657[2], i657[3])
  request.r(i657[4], i657[5], 0, i656, 'sprite')
  i656.flipX = !!i657[6]
  i656.flipY = !!i657[7]
  i656.drawMode = i657[8]
  i656.size = new pc.Vec2( i657[9], i657[10] )
  i656.tileMode = i657[11]
  i656.adaptiveModeThreshold = i657[12]
  i656.maskInteraction = i657[13]
  i656.spriteSortPoint = i657[14]
  i656.enabled = !!i657[15]
  request.r(i657[16], i657[17], 0, i656, 'sharedMaterial')
  var i659 = i657[18]
  var i658 = []
  for(var i = 0; i < i659.length; i += 2) {
  request.r(i659[i + 0], i659[i + 1], 2, i658, '')
  }
  i656.sharedMaterials = i658
  i656.receiveShadows = !!i657[19]
  i656.shadowCastingMode = i657[20]
  i656.sortingLayerID = i657[21]
  i656.sortingOrder = i657[22]
  i656.lightmapIndex = i657[23]
  i656.lightmapSceneIndex = i657[24]
  i656.lightmapScaleOffset = new pc.Vec4( i657[25], i657[26], i657[27], i657[28] )
  i656.lightProbeUsage = i657[29]
  i656.reflectionProbeUsage = i657[30]
  return i656
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D"] = function (request, data, root) {
  var i662 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D' )
  var i663 = data
  i662.usedByComposite = !!i663[0]
  i662.autoTiling = !!i663[1]
  i662.size = new pc.Vec2( i663[2], i663[3] )
  i662.edgeRadius = i663[4]
  i662.enabled = !!i663[5]
  i662.isTrigger = !!i663[6]
  i662.usedByEffector = !!i663[7]
  i662.density = i663[8]
  i662.offset = new pc.Vec2( i663[9], i663[10] )
  request.r(i663[11], i663[12], 0, i662, 'material')
  return i662
}

Deserializers["Food"] = function (request, data, root) {
  var i664 = root || request.c( 'Food' )
  var i665 = data
  request.r(i665[0], i665[1], 0, i664, 'MySprite')
  return i664
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i666 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i667 = data
  i666.name = i667[0]
  i666.tagId = i667[1]
  i666.enabled = !!i667[2]
  i666.isStatic = !!i667[3]
  i666.layer = i667[4]
  return i666
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i668 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i669 = data
  i668.pivot = new pc.Vec2( i669[0], i669[1] )
  i668.anchorMin = new pc.Vec2( i669[2], i669[3] )
  i668.anchorMax = new pc.Vec2( i669[4], i669[5] )
  i668.sizeDelta = new pc.Vec2( i669[6], i669[7] )
  i668.anchoredPosition3D = new pc.Vec3( i669[8], i669[9], i669[10] )
  i668.rotation = new pc.Quat(i669[11], i669[12], i669[13], i669[14])
  i668.scale = new pc.Vec3( i669[15], i669[16], i669[17] )
  return i668
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i670 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i671 = data
  i670.planeDistance = i671[0]
  i670.referencePixelsPerUnit = i671[1]
  i670.isFallbackOverlay = !!i671[2]
  i670.renderMode = i671[3]
  i670.renderOrder = i671[4]
  i670.sortingLayerName = i671[5]
  i670.sortingOrder = i671[6]
  i670.scaleFactor = i671[7]
  request.r(i671[8], i671[9], 0, i670, 'worldCamera')
  i670.overrideSorting = !!i671[10]
  i670.pixelPerfect = !!i671[11]
  i670.targetDisplay = i671[12]
  i670.overridePixelPerfect = !!i671[13]
  i670.enabled = !!i671[14]
  return i670
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i672 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i673 = data
  i672.m_UiScaleMode = i673[0]
  i672.m_ReferencePixelsPerUnit = i673[1]
  i672.m_ScaleFactor = i673[2]
  i672.m_ReferenceResolution = new pc.Vec2( i673[3], i673[4] )
  i672.m_ScreenMatchMode = i673[5]
  i672.m_MatchWidthOrHeight = i673[6]
  i672.m_PhysicalUnit = i673[7]
  i672.m_FallbackScreenDPI = i673[8]
  i672.m_DefaultSpriteDPI = i673[9]
  i672.m_DynamicPixelsPerUnit = i673[10]
  i672.m_PresetInfoIsWorld = !!i673[11]
  return i672
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i674 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i675 = data
  i674.m_IgnoreReversedGraphics = !!i675[0]
  i674.m_BlockingObjects = i675[1]
  i674.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i675[2] )
  return i674
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i676 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i677 = data
  i676.cullTransparentMesh = !!i677[0]
  return i676
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i678 = root || request.c( 'UnityEngine.UI.Image' )
  var i679 = data
  request.r(i679[0], i679[1], 0, i678, 'm_Sprite')
  i678.m_Type = i679[2]
  i678.m_PreserveAspect = !!i679[3]
  i678.m_FillCenter = !!i679[4]
  i678.m_FillMethod = i679[5]
  i678.m_FillAmount = i679[6]
  i678.m_FillClockwise = !!i679[7]
  i678.m_FillOrigin = i679[8]
  i678.m_UseSpriteMesh = !!i679[9]
  i678.m_PixelsPerUnitMultiplier = i679[10]
  request.r(i679[11], i679[12], 0, i678, 'm_Material')
  i678.m_Maskable = !!i679[13]
  i678.m_Color = new pc.Color(i679[14], i679[15], i679[16], i679[17])
  i678.m_RaycastTarget = !!i679[18]
  i678.m_RaycastPadding = new pc.Vec4( i679[19], i679[20], i679[21], i679[22] )
  return i678
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animation"] = function (request, data, root) {
  var i680 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animation' )
  var i681 = data
  i680.playAutomatically = !!i681[0]
  request.r(i681[1], i681[2], 0, i680, 'clip')
  var i683 = i681[3]
  var i682 = []
  for(var i = 0; i < i683.length; i += 2) {
  request.r(i683[i + 0], i683[i + 1], 2, i682, '')
  }
  i680.clips = i682
  i680.wrapMode = i681[4]
  i680.enabled = !!i681[5]
  return i680
}

Deserializers["UnityEngine.UI.Outline"] = function (request, data, root) {
  var i686 = root || request.c( 'UnityEngine.UI.Outline' )
  var i687 = data
  i686.m_EffectColor = new pc.Color(i687[0], i687[1], i687[2], i687[3])
  i686.m_EffectDistance = new pc.Vec2( i687[4], i687[5] )
  i686.m_UseGraphicAlpha = !!i687[6]
  return i686
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i688 = root || request.c( 'UnityEngine.UI.Button' )
  var i689 = data
  i688.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i689[0], i688.m_OnClick)
  i688.m_Navigation = request.d('UnityEngine.UI.Navigation', i689[1], i688.m_Navigation)
  i688.m_Transition = i689[2]
  i688.m_Colors = request.d('UnityEngine.UI.ColorBlock', i689[3], i688.m_Colors)
  i688.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i689[4], i688.m_SpriteState)
  i688.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i689[5], i688.m_AnimationTriggers)
  i688.m_Interactable = !!i689[6]
  request.r(i689[7], i689[8], 0, i688, 'm_TargetGraphic')
  return i688
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i690 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i691 = data
  i690.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i691[0], i690.m_PersistentCalls)
  return i690
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i692 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i693 = data
  var i695 = i693[0]
  var i694 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i695.length; i += 1) {
    i694.add(request.d('UnityEngine.Events.PersistentCall', i695[i + 0]));
  }
  i692.m_Calls = i694
  return i692
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i698 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i699 = data
  request.r(i699[0], i699[1], 0, i698, 'm_Target')
  i698.m_TargetAssemblyTypeName = i699[2]
  i698.m_MethodName = i699[3]
  i698.m_Mode = i699[4]
  i698.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i699[5], i698.m_Arguments)
  i698.m_CallState = i699[6]
  return i698
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i700 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i701 = data
  request.r(i701[0], i701[1], 0, i700, 'm_ObjectArgument')
  i700.m_ObjectArgumentAssemblyTypeName = i701[2]
  i700.m_IntArgument = i701[3]
  i700.m_FloatArgument = i701[4]
  i700.m_StringArgument = i701[5]
  i700.m_BoolArgument = !!i701[6]
  return i700
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i702 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i703 = data
  i702.m_Mode = i703[0]
  i702.m_WrapAround = !!i703[1]
  request.r(i703[2], i703[3], 0, i702, 'm_SelectOnUp')
  request.r(i703[4], i703[5], 0, i702, 'm_SelectOnDown')
  request.r(i703[6], i703[7], 0, i702, 'm_SelectOnLeft')
  request.r(i703[8], i703[9], 0, i702, 'm_SelectOnRight')
  return i702
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i704 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i705 = data
  i704.m_NormalColor = new pc.Color(i705[0], i705[1], i705[2], i705[3])
  i704.m_HighlightedColor = new pc.Color(i705[4], i705[5], i705[6], i705[7])
  i704.m_PressedColor = new pc.Color(i705[8], i705[9], i705[10], i705[11])
  i704.m_SelectedColor = new pc.Color(i705[12], i705[13], i705[14], i705[15])
  i704.m_DisabledColor = new pc.Color(i705[16], i705[17], i705[18], i705[19])
  i704.m_ColorMultiplier = i705[20]
  i704.m_FadeDuration = i705[21]
  return i704
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i706 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i707 = data
  request.r(i707[0], i707[1], 0, i706, 'm_HighlightedSprite')
  request.r(i707[2], i707[3], 0, i706, 'm_PressedSprite')
  request.r(i707[4], i707[5], 0, i706, 'm_SelectedSprite')
  request.r(i707[6], i707[7], 0, i706, 'm_DisabledSprite')
  return i706
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i708 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i709 = data
  i708.m_NormalTrigger = i709[0]
  i708.m_HighlightedTrigger = i709[1]
  i708.m_PressedTrigger = i709[2]
  i708.m_SelectedTrigger = i709[3]
  i708.m_DisabledTrigger = i709[4]
  return i708
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i710 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i711 = data
  i710.m_hasFontAssetChanged = !!i711[0]
  request.r(i711[1], i711[2], 0, i710, 'm_baseMaterial')
  i710.m_maskOffset = new pc.Vec4( i711[3], i711[4], i711[5], i711[6] )
  i710.m_text = i711[7]
  i710.m_isRightToLeft = !!i711[8]
  request.r(i711[9], i711[10], 0, i710, 'm_fontAsset')
  request.r(i711[11], i711[12], 0, i710, 'm_sharedMaterial')
  var i713 = i711[13]
  var i712 = []
  for(var i = 0; i < i713.length; i += 2) {
  request.r(i713[i + 0], i713[i + 1], 2, i712, '')
  }
  i710.m_fontSharedMaterials = i712
  request.r(i711[14], i711[15], 0, i710, 'm_fontMaterial')
  var i715 = i711[16]
  var i714 = []
  for(var i = 0; i < i715.length; i += 2) {
  request.r(i715[i + 0], i715[i + 1], 2, i714, '')
  }
  i710.m_fontMaterials = i714
  i710.m_fontColor32 = UnityEngine.Color32.ConstructColor(i711[17], i711[18], i711[19], i711[20])
  i710.m_fontColor = new pc.Color(i711[21], i711[22], i711[23], i711[24])
  i710.m_enableVertexGradient = !!i711[25]
  i710.m_colorMode = i711[26]
  i710.m_fontColorGradient = request.d('TMPro.VertexGradient', i711[27], i710.m_fontColorGradient)
  request.r(i711[28], i711[29], 0, i710, 'm_fontColorGradientPreset')
  request.r(i711[30], i711[31], 0, i710, 'm_spriteAsset')
  i710.m_tintAllSprites = !!i711[32]
  request.r(i711[33], i711[34], 0, i710, 'm_StyleSheet')
  i710.m_TextStyleHashCode = i711[35]
  i710.m_overrideHtmlColors = !!i711[36]
  i710.m_faceColor = UnityEngine.Color32.ConstructColor(i711[37], i711[38], i711[39], i711[40])
  i710.m_fontSize = i711[41]
  i710.m_fontSizeBase = i711[42]
  i710.m_fontWeight = i711[43]
  i710.m_enableAutoSizing = !!i711[44]
  i710.m_fontSizeMin = i711[45]
  i710.m_fontSizeMax = i711[46]
  i710.m_fontStyle = i711[47]
  i710.m_HorizontalAlignment = i711[48]
  i710.m_VerticalAlignment = i711[49]
  i710.m_textAlignment = i711[50]
  i710.m_characterSpacing = i711[51]
  i710.m_wordSpacing = i711[52]
  i710.m_lineSpacing = i711[53]
  i710.m_lineSpacingMax = i711[54]
  i710.m_paragraphSpacing = i711[55]
  i710.m_charWidthMaxAdj = i711[56]
  i710.m_enableWordWrapping = !!i711[57]
  i710.m_wordWrappingRatios = i711[58]
  i710.m_overflowMode = i711[59]
  request.r(i711[60], i711[61], 0, i710, 'm_linkedTextComponent')
  request.r(i711[62], i711[63], 0, i710, 'parentLinkedComponent')
  i710.m_enableKerning = !!i711[64]
  i710.m_enableExtraPadding = !!i711[65]
  i710.checkPaddingRequired = !!i711[66]
  i710.m_isRichText = !!i711[67]
  i710.m_parseCtrlCharacters = !!i711[68]
  i710.m_isOrthographic = !!i711[69]
  i710.m_isCullingEnabled = !!i711[70]
  i710.m_horizontalMapping = i711[71]
  i710.m_verticalMapping = i711[72]
  i710.m_uvLineOffset = i711[73]
  i710.m_geometrySortingOrder = i711[74]
  i710.m_IsTextObjectScaleStatic = !!i711[75]
  i710.m_VertexBufferAutoSizeReduction = !!i711[76]
  i710.m_useMaxVisibleDescender = !!i711[77]
  i710.m_pageToDisplay = i711[78]
  i710.m_margin = new pc.Vec4( i711[79], i711[80], i711[81], i711[82] )
  i710.m_isUsingLegacyAnimationComponent = !!i711[83]
  i710.m_isVolumetricText = !!i711[84]
  request.r(i711[85], i711[86], 0, i710, 'm_Material')
  i710.m_Maskable = !!i711[87]
  i710.m_Color = new pc.Color(i711[88], i711[89], i711[90], i711[91])
  i710.m_RaycastTarget = !!i711[92]
  i710.m_RaycastPadding = new pc.Vec4( i711[93], i711[94], i711[95], i711[96] )
  return i710
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i716 = root || request.c( 'TMPro.VertexGradient' )
  var i717 = data
  i716.topLeft = new pc.Color(i717[0], i717[1], i717[2], i717[3])
  i716.topRight = new pc.Color(i717[4], i717[5], i717[6], i717[7])
  i716.bottomLeft = new pc.Color(i717[8], i717[9], i717[10], i717[11])
  i716.bottomRight = new pc.Color(i717[12], i717[13], i717[14], i717[15])
  return i716
}

Deserializers["EndCardController"] = function (request, data, root) {
  var i718 = root || request.c( 'EndCardController' )
  var i719 = data
  i718.alwaysShowEndcardTESTING = !!i719[0]
  i718.useBG = !!i719[1]
  i718.useOverlay = !!i719[2]
  i718.EndCardOpenedEvent = request.d('UnityEngine.Events.UnityEvent', i719[3], i718.EndCardOpenedEvent)
  i718._backgroundColor = new pc.Color(i719[4], i719[5], i719[6], i719[7])
  request.r(i719[8], i719[9], 0, i718, '_backgroundTexture')
  request.r(i719[10], i719[11], 0, i718, '_iconTexture')
  i718._iconColor = new pc.Color(i719[12], i719[13], i719[14], i719[15])
  request.r(i719[16], i719[17], 0, i718, '_buttonTexture')
  i718._buttonColor = new pc.Color(i719[18], i719[19], i719[20], i719[21])
  i718._endCardDescriptionText = i719[22]
  i718._endCardDescriptionTextSecondry = i719[23]
  i718._CTAButtonText = i719[24]
  i718._useBestFitOnCTA = !!i719[25]
  i718._CTAFontColor = new pc.Color(i719[26], i719[27], i719[28], i719[29])
  i718._descriptionFontColor = new pc.Color(i719[30], i719[31], i719[32], i719[33])
  i718._descriptionFontColorSecondry = new pc.Color(i719[34], i719[35], i719[36], i719[37])
  request.r(i719[38], i719[39], 0, i718, '_CTAFont')
  request.r(i719[40], i719[41], 0, i718, '_descriptionFont')
  request.r(i719[42], i719[43], 0, i718, '_descriptionFontSecondry')
  i718._CTAFontSize = i719[44]
  i718._descriptionFontSize = i719[45]
  i718._descriptionFontSizeSecondry = i719[46]
  i718._centerDescriptionX = !!i719[47]
  i718._centerDescriptionY = !!i719[48]
  i718._centerDescriptionXSecondry = !!i719[49]
  i718._centerDescriptionYSecondry = !!i719[50]
  i718._centerButtonX = !!i719[51]
  i718._centerButtonY = !!i719[52]
  i718._descriptionPositionX = i719[53]
  i718._descriptionPositionY = i719[54]
  i718._descriptionPositionXSecondry = i719[55]
  i718._descriptionPositionYSecondry = i719[56]
  i718._buttonPositionX = i719[57]
  i718._buttonPositionY = i719[58]
  i718._CTAFontSizeLandscape = i719[59]
  i718._descriptionFontSizeLandscape = i719[60]
  i718._descriptionFontSizeLandscapeSecondry = i719[61]
  i718._centerDescriptionXLandscape = !!i719[62]
  i718._centerDescriptionYLandscape = !!i719[63]
  i718._centerDescriptionXLandscapeSecondry = !!i719[64]
  i718._centerDescriptionYLandscapeSecondry = !!i719[65]
  i718._centerButtonXLandscape = !!i719[66]
  i718._centerButtonYLandscape = !!i719[67]
  i718._descriptionPositionXLandscape = i719[68]
  i718._descriptionPositionYLandscape = i719[69]
  i718._descriptionPositionXLandscapeSecondry = i719[70]
  i718._descriptionPositionYLandscapeSecondry = i719[71]
  i718._buttonPositionXLandscape = i719[72]
  i718._buttonPositionYLandscape = i719[73]
  i718._centerIconX = !!i719[74]
  i718._centerIconY = !!i719[75]
  i718._iconPositionX = i719[76]
  i718._iconPositionY = i719[77]
  i718._iconSize = i719[78]
  i718._roundEdgesOnIcon = !!i719[79]
  i718._centerIconXLandscape = !!i719[80]
  i718._centerIconYLandscape = !!i719[81]
  i718._iconPositionXLandscape = i719[82]
  i718._iconPositionYLandscape = i719[83]
  i718._iconSizeLandscape = i719[84]
  i718._roundEdgesOnIconLandscape = !!i719[85]
  i718._endCardClickableOptions = i719[86]
  i718._buttonAnimationType = i719[87]
  i718._endCardPortraitAnimationType = i719[88]
  i718._endCardLandscapeAnimationType = i719[89]
  i718.openStoreAtEndCardOpen = !!i719[90]
  request.r(i719[91], i719[92], 0, i718, '_backgroundImage')
  request.r(i719[93], i719[94], 0, i718, '_CTAButton')
  request.r(i719[95], i719[96], 0, i718, '_ScreenCTAButton')
  request.r(i719[97], i719[98], 0, i718, '_CTAButtonTextText')
  request.r(i719[99], i719[100], 0, i718, '_EndCardDescriptionTextText')
  request.r(i719[101], i719[102], 0, i718, '_EndCardDescriptionTextTextSecondry')
  request.r(i719[103], i719[104], 0, i718, '_maskIcon')
  request.r(i719[105], i719[106], 0, i718, '_iconRect')
  request.r(i719[107], i719[108], 0, i718, '_iconRectMask')
  request.r(i719[109], i719[110], 0, i718, '_descriptionRect')
  request.r(i719[111], i719[112], 0, i718, '_descriptionRectSecondry')
  request.r(i719[113], i719[114], 0, i718, '_buttonRect')
  request.r(i719[115], i719[116], 0, i718, '_CTAButtonAnimator')
  request.r(i719[117], i719[118], 0, i718, '_endCardAnimator')
  request.r(i719[119], i719[120], 0, i718, '_iconImage')
  request.r(i719[121], i719[122], 0, i718, '_CTAButtonImage')
  return i718
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i720 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i721 = data
  i720.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i721[0], i720.m_PersistentCalls)
  return i720
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i722 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i723 = data
  request.r(i723[0], i723[1], 0, i722, 'animatorController')
  request.r(i723[2], i723[3], 0, i722, 'avatar')
  i722.updateMode = i723[4]
  i722.hasTransformHierarchy = !!i723[5]
  i722.applyRootMotion = !!i723[6]
  var i725 = i723[7]
  var i724 = []
  for(var i = 0; i < i725.length; i += 2) {
  request.r(i725[i + 0], i725[i + 1], 2, i724, '')
  }
  i722.humanBones = i724
  i722.enabled = !!i723[8]
  return i722
}

Deserializers["EndCardSetScale"] = function (request, data, root) {
  var i728 = root || request.c( 'EndCardSetScale' )
  var i729 = data
  return i728
}

Deserializers["UnityEngine.UI.AspectRatioFitter"] = function (request, data, root) {
  var i730 = root || request.c( 'UnityEngine.UI.AspectRatioFitter' )
  var i731 = data
  i730.m_AspectMode = i731[0]
  i730.m_AspectRatio = i731[1]
  return i730
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i732 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i733 = data
  request.r(i733[0], i733[1], 0, i732, 'm_Texture')
  i732.m_UVRect = UnityEngine.Rect.MinMaxRect(i733[2], i733[3], i733[4], i733[5])
  request.r(i733[6], i733[7], 0, i732, 'm_Material')
  i732.m_Maskable = !!i733[8]
  i732.m_Color = new pc.Color(i733[9], i733[10], i733[11], i733[12])
  i732.m_RaycastTarget = !!i733[13]
  i732.m_RaycastPadding = new pc.Vec4( i733[14], i733[15], i733[16], i733[17] )
  return i732
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i734 = root || request.c( 'UnityEngine.UI.Mask' )
  var i735 = data
  i734.m_ShowMaskGraphic = !!i735[0]
  return i734
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i736 = root || request.c( 'UnityEngine.UI.Text' )
  var i737 = data
  i736.m_FontData = request.d('UnityEngine.UI.FontData', i737[0], i736.m_FontData)
  i736.m_Text = i737[1]
  request.r(i737[2], i737[3], 0, i736, 'm_Material')
  i736.m_Maskable = !!i737[4]
  i736.m_Color = new pc.Color(i737[5], i737[6], i737[7], i737[8])
  i736.m_RaycastTarget = !!i737[9]
  i736.m_RaycastPadding = new pc.Vec4( i737[10], i737[11], i737[12], i737[13] )
  return i736
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i738 = root || request.c( 'UnityEngine.UI.FontData' )
  var i739 = data
  request.r(i739[0], i739[1], 0, i738, 'm_Font')
  i738.m_FontSize = i739[2]
  i738.m_FontStyle = i739[3]
  i738.m_BestFit = !!i739[4]
  i738.m_MinSize = i739[5]
  i738.m_MaxSize = i739[6]
  i738.m_Alignment = i739[7]
  i738.m_AlignByGeometry = !!i739[8]
  i738.m_RichText = !!i739[9]
  i738.m_HorizontalOverflow = i739[10]
  i738.m_VerticalOverflow = i739[11]
  i738.m_LineSpacing = i739[12]
  return i738
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i740 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i741 = data
  i740.m_Alpha = i741[0]
  i740.m_Interactable = !!i741[1]
  i740.m_BlocksRaycasts = !!i741[2]
  i740.m_IgnoreParentGroups = !!i741[3]
  i740.enabled = !!i741[4]
  return i740
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i742 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i743 = data
  i742.name = i743[0]
  i742.index = i743[1]
  i742.startup = !!i743[2]
  return i742
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i744 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i745 = data
  i744.aspect = i745[0]
  i744.orthographic = !!i745[1]
  i744.orthographicSize = i745[2]
  i744.backgroundColor = new pc.Color(i745[3], i745[4], i745[5], i745[6])
  i744.nearClipPlane = i745[7]
  i744.farClipPlane = i745[8]
  i744.fieldOfView = i745[9]
  i744.depth = i745[10]
  i744.clearFlags = i745[11]
  i744.cullingMask = i745[12]
  i744.rect = i745[13]
  request.r(i745[14], i745[15], 0, i744, 'targetTexture')
  i744.usePhysicalProperties = !!i745[16]
  i744.focalLength = i745[17]
  i744.sensorSize = new pc.Vec2( i745[18], i745[19] )
  i744.lensShift = new pc.Vec2( i745[20], i745[21] )
  i744.gateFit = i745[22]
  i744.commandBufferCount = i745[23]
  i744.cameraType = i745[24]
  i744.enabled = !!i745[25]
  return i744
}

Deserializers["UnityEngine.EventSystems.Physics2DRaycaster"] = function (request, data, root) {
  var i746 = root || request.c( 'UnityEngine.EventSystems.Physics2DRaycaster' )
  var i747 = data
  i746.m_EventMask = UnityEngine.LayerMask.FromIntegerValue( i747[0] )
  i746.m_MaxRayIntersections = i747[1]
  return i746
}

Deserializers["GameManager"] = function (request, data, root) {
  var i748 = root || request.c( 'GameManager' )
  var i749 = data
  var i751 = i749[0]
  var i750 = new (System.Collections.Generic.List$1(Bridge.ns('GrillPlacement')))
  for(var i = 0; i < i751.length; i += 2) {
  request.r(i751[i + 0], i751[i + 1], 1, i750, '')
  }
  i748.Placements = i750
  request.r(i749[1], i749[2], 0, i748, 'FoodPrefab')
  request.r(i749[3], i749[4], 0, i748, 'PivotLeft')
  request.r(i749[5], i749[6], 0, i748, 'PivotRigth')
  request.r(i749[7], i749[8], 0, i748, 'PivotMid')
  request.r(i749[9], i749[10], 0, i748, 'PivotMaxRigth')
  var i753 = i749[11]
  var i752 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i753.length; i += 2) {
  request.r(i753[i + 0], i753[i + 1], 1, i752, '')
  }
  i748.MeatFoodSprites = i752
  var i755 = i749[12]
  var i754 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i755.length; i += 2) {
  request.r(i755[i + 0], i755[i + 1], 1, i754, '')
  }
  i748.GreenFoodSprites = i754
  var i757 = i749[13]
  var i756 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i757.length; i += 2) {
  request.r(i757[i + 0], i757[i + 1], 1, i756, '')
  }
  i748.MixFoodSprites = i756
  var i759 = i749[14]
  var i758 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i759.length; i += 2) {
  request.r(i759[i + 0], i759[i + 1], 1, i758, '')
  }
  i748.ChoosenSprite = i758
  request.r(i749[15], i749[16], 0, i748, 'Belt')
  i748.BeltSpeed = i749[17]
  i748.FoodSpeed = i749[18]
  i748.UseGreenFood = !!i749[19]
  i748.UseMeetFood = !!i749[20]
  i748.GameOver = !!i749[21]
  request.r(i749[22], i749[23], 0, i748, 'PanelWin')
  request.r(i749[24], i749[25], 0, i748, 'PlayButton')
  request.r(i749[26], i749[27], 0, i748, 'HandMotion')
  request.r(i749[28], i749[29], 0, i748, 'FirstSprite')
  return i748
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i764 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i765 = data
  request.r(i765[0], i765[1], 0, i764, 'clip')
  request.r(i765[2], i765[3], 0, i764, 'outputAudioMixerGroup')
  i764.playOnAwake = !!i765[4]
  i764.loop = !!i765[5]
  i764.time = i765[6]
  i764.volume = i765[7]
  i764.pitch = i765[8]
  i764.enabled = !!i765[9]
  return i764
}

Deserializers["GrillPlacement"] = function (request, data, root) {
  var i766 = root || request.c( 'GrillPlacement' )
  var i767 = data
  request.r(i767[0], i767[1], 0, i766, 'MyImage')
  request.r(i767[2], i767[3], 0, i766, 'Sprite')
  request.r(i767[4], i767[5], 0, i766, 'InfoTxt')
  var i769 = i767[6]
  var i768 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i769.length; i += 2) {
  request.r(i769[i + 0], i769[i + 1], 1, i768, '')
  }
  i766.Spots = i768
  i766.Active = !!i767[7]
  i766.visibletest = !!i767[8]
  request.r(i767[9], i767[10], 0, i766, 'DoneImg')
  return i766
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i772 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i773 = data
  i772.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i773[0], i772.main)
  i772.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i773[1], i772.colorBySpeed)
  i772.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i773[2], i772.colorOverLifetime)
  i772.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i773[3], i772.emission)
  i772.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i773[4], i772.rotationBySpeed)
  i772.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i773[5], i772.rotationOverLifetime)
  i772.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i773[6], i772.shape)
  i772.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i773[7], i772.sizeBySpeed)
  i772.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i773[8], i772.sizeOverLifetime)
  i772.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i773[9], i772.textureSheetAnimation)
  i772.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i773[10], i772.velocityOverLifetime)
  i772.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i773[11], i772.noise)
  i772.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i773[12], i772.inheritVelocity)
  i772.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i773[13], i772.forceOverLifetime)
  i772.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i773[14], i772.limitVelocityOverLifetime)
  i772.useAutoRandomSeed = !!i773[15]
  i772.randomSeed = i773[16]
  return i772
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i774 = root || new pc.ParticleSystemMain()
  var i775 = data
  i774.duration = i775[0]
  i774.loop = !!i775[1]
  i774.prewarm = !!i775[2]
  i774.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i775[3], i774.startDelay)
  i774.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i775[4], i774.startLifetime)
  i774.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i775[5], i774.startSpeed)
  i774.startSize3D = !!i775[6]
  i774.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i775[7], i774.startSizeX)
  i774.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i775[8], i774.startSizeY)
  i774.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i775[9], i774.startSizeZ)
  i774.startRotation3D = !!i775[10]
  i774.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i775[11], i774.startRotationX)
  i774.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i775[12], i774.startRotationY)
  i774.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i775[13], i774.startRotationZ)
  i774.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i775[14], i774.startColor)
  i774.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i775[15], i774.gravityModifier)
  i774.simulationSpace = i775[16]
  request.r(i775[17], i775[18], 0, i774, 'customSimulationSpace')
  i774.simulationSpeed = i775[19]
  i774.useUnscaledTime = !!i775[20]
  i774.scalingMode = i775[21]
  i774.playOnAwake = !!i775[22]
  i774.maxParticles = i775[23]
  i774.emitterVelocityMode = i775[24]
  i774.stopAction = i775[25]
  return i774
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i776 = root || new pc.MinMaxCurve()
  var i777 = data
  i776.mode = i777[0]
  i776.curveMin = new pc.AnimationCurve( { keys_flow: i777[1] } )
  i776.curveMax = new pc.AnimationCurve( { keys_flow: i777[2] } )
  i776.curveMultiplier = i777[3]
  i776.constantMin = i777[4]
  i776.constantMax = i777[5]
  return i776
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i778 = root || new pc.MinMaxGradient()
  var i779 = data
  i778.mode = i779[0]
  i778.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i779[1], i778.gradientMin)
  i778.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i779[2], i778.gradientMax)
  i778.colorMin = new pc.Color(i779[3], i779[4], i779[5], i779[6])
  i778.colorMax = new pc.Color(i779[7], i779[8], i779[9], i779[10])
  return i778
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i780 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i781 = data
  i780.mode = i781[0]
  var i783 = i781[1]
  var i782 = []
  for(var i = 0; i < i783.length; i += 1) {
    i782.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i783[i + 0]) );
  }
  i780.colorKeys = i782
  var i785 = i781[2]
  var i784 = []
  for(var i = 0; i < i785.length; i += 1) {
    i784.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i785[i + 0]) );
  }
  i780.alphaKeys = i784
  return i780
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i786 = root || new pc.ParticleSystemColorBySpeed()
  var i787 = data
  i786.enabled = !!i787[0]
  i786.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i787[1], i786.color)
  i786.range = new pc.Vec2( i787[2], i787[3] )
  return i786
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i790 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i791 = data
  i790.color = new pc.Color(i791[0], i791[1], i791[2], i791[3])
  i790.time = i791[4]
  return i790
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i794 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i795 = data
  i794.alpha = i795[0]
  i794.time = i795[1]
  return i794
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i796 = root || new pc.ParticleSystemColorOverLifetime()
  var i797 = data
  i796.enabled = !!i797[0]
  i796.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i797[1], i796.color)
  return i796
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i798 = root || new pc.ParticleSystemEmitter()
  var i799 = data
  i798.enabled = !!i799[0]
  i798.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i799[1], i798.rateOverTime)
  i798.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i799[2], i798.rateOverDistance)
  var i801 = i799[3]
  var i800 = []
  for(var i = 0; i < i801.length; i += 1) {
    i800.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i801[i + 0]) );
  }
  i798.bursts = i800
  return i798
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i804 = root || new pc.ParticleSystemBurst()
  var i805 = data
  i804.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i805[0], i804.count)
  i804.cycleCount = i805[1]
  i804.minCount = i805[2]
  i804.maxCount = i805[3]
  i804.repeatInterval = i805[4]
  i804.time = i805[5]
  return i804
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i806 = root || new pc.ParticleSystemRotationBySpeed()
  var i807 = data
  i806.enabled = !!i807[0]
  i806.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i807[1], i806.x)
  i806.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i807[2], i806.y)
  i806.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i807[3], i806.z)
  i806.separateAxes = !!i807[4]
  i806.range = new pc.Vec2( i807[5], i807[6] )
  return i806
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i808 = root || new pc.ParticleSystemRotationOverLifetime()
  var i809 = data
  i808.enabled = !!i809[0]
  i808.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i809[1], i808.x)
  i808.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i809[2], i808.y)
  i808.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i809[3], i808.z)
  i808.separateAxes = !!i809[4]
  return i808
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i810 = root || new pc.ParticleSystemShape()
  var i811 = data
  i810.enabled = !!i811[0]
  i810.shapeType = i811[1]
  i810.randomDirectionAmount = i811[2]
  i810.sphericalDirectionAmount = i811[3]
  i810.randomPositionAmount = i811[4]
  i810.alignToDirection = !!i811[5]
  i810.radius = i811[6]
  i810.radiusMode = i811[7]
  i810.radiusSpread = i811[8]
  i810.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i811[9], i810.radiusSpeed)
  i810.radiusThickness = i811[10]
  i810.angle = i811[11]
  i810.length = i811[12]
  i810.boxThickness = new pc.Vec3( i811[13], i811[14], i811[15] )
  i810.meshShapeType = i811[16]
  request.r(i811[17], i811[18], 0, i810, 'mesh')
  request.r(i811[19], i811[20], 0, i810, 'meshRenderer')
  request.r(i811[21], i811[22], 0, i810, 'skinnedMeshRenderer')
  i810.useMeshMaterialIndex = !!i811[23]
  i810.meshMaterialIndex = i811[24]
  i810.useMeshColors = !!i811[25]
  i810.normalOffset = i811[26]
  i810.arc = i811[27]
  i810.arcMode = i811[28]
  i810.arcSpread = i811[29]
  i810.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i811[30], i810.arcSpeed)
  i810.donutRadius = i811[31]
  i810.position = new pc.Vec3( i811[32], i811[33], i811[34] )
  i810.rotation = new pc.Vec3( i811[35], i811[36], i811[37] )
  i810.scale = new pc.Vec3( i811[38], i811[39], i811[40] )
  return i810
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i812 = root || new pc.ParticleSystemSizeBySpeed()
  var i813 = data
  i812.enabled = !!i813[0]
  i812.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i813[1], i812.x)
  i812.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i813[2], i812.y)
  i812.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i813[3], i812.z)
  i812.separateAxes = !!i813[4]
  i812.range = new pc.Vec2( i813[5], i813[6] )
  return i812
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i814 = root || new pc.ParticleSystemSizeOverLifetime()
  var i815 = data
  i814.enabled = !!i815[0]
  i814.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i815[1], i814.x)
  i814.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i815[2], i814.y)
  i814.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i815[3], i814.z)
  i814.separateAxes = !!i815[4]
  return i814
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i816 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i817 = data
  i816.enabled = !!i817[0]
  i816.mode = i817[1]
  i816.animation = i817[2]
  i816.numTilesX = i817[3]
  i816.numTilesY = i817[4]
  i816.useRandomRow = !!i817[5]
  i816.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i817[6], i816.frameOverTime)
  i816.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i817[7], i816.startFrame)
  i816.cycleCount = i817[8]
  i816.rowIndex = i817[9]
  i816.flipU = i817[10]
  i816.flipV = i817[11]
  i816.spriteCount = i817[12]
  var i819 = i817[13]
  var i818 = []
  for(var i = 0; i < i819.length; i += 2) {
  request.r(i819[i + 0], i819[i + 1], 2, i818, '')
  }
  i816.sprites = i818
  return i816
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i822 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i823 = data
  i822.enabled = !!i823[0]
  i822.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i823[1], i822.x)
  i822.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i823[2], i822.y)
  i822.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i823[3], i822.z)
  i822.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i823[4], i822.radial)
  i822.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i823[5], i822.speedModifier)
  i822.space = i823[6]
  i822.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i823[7], i822.orbitalX)
  i822.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i823[8], i822.orbitalY)
  i822.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i823[9], i822.orbitalZ)
  i822.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i823[10], i822.orbitalOffsetX)
  i822.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i823[11], i822.orbitalOffsetY)
  i822.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i823[12], i822.orbitalOffsetZ)
  return i822
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i824 = root || new pc.ParticleSystemNoise()
  var i825 = data
  i824.enabled = !!i825[0]
  i824.separateAxes = !!i825[1]
  i824.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i825[2], i824.strengthX)
  i824.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i825[3], i824.strengthY)
  i824.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i825[4], i824.strengthZ)
  i824.frequency = i825[5]
  i824.damping = !!i825[6]
  i824.octaveCount = i825[7]
  i824.octaveMultiplier = i825[8]
  i824.octaveScale = i825[9]
  i824.quality = i825[10]
  i824.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i825[11], i824.scrollSpeed)
  i824.scrollSpeedMultiplier = i825[12]
  i824.remapEnabled = !!i825[13]
  i824.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i825[14], i824.remapX)
  i824.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i825[15], i824.remapY)
  i824.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i825[16], i824.remapZ)
  i824.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i825[17], i824.positionAmount)
  i824.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i825[18], i824.rotationAmount)
  i824.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i825[19], i824.sizeAmount)
  return i824
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i826 = root || new pc.ParticleSystemInheritVelocity()
  var i827 = data
  i826.enabled = !!i827[0]
  i826.mode = i827[1]
  i826.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i827[2], i826.curve)
  return i826
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i828 = root || new pc.ParticleSystemForceOverLifetime()
  var i829 = data
  i828.enabled = !!i829[0]
  i828.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i829[1], i828.x)
  i828.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i829[2], i828.y)
  i828.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i829[3], i828.z)
  i828.space = i829[4]
  i828.randomized = !!i829[5]
  return i828
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i830 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i831 = data
  i830.enabled = !!i831[0]
  i830.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i831[1], i830.limit)
  i830.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i831[2], i830.limitX)
  i830.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i831[3], i830.limitY)
  i830.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i831[4], i830.limitZ)
  i830.dampen = i831[5]
  i830.separateAxes = !!i831[6]
  i830.space = i831[7]
  i830.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i831[8], i830.drag)
  i830.multiplyDragByParticleSize = !!i831[9]
  i830.multiplyDragByParticleVelocity = !!i831[10]
  return i830
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i832 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i833 = data
  request.r(i833[0], i833[1], 0, i832, 'mesh')
  i832.meshCount = i833[2]
  i832.activeVertexStreamsCount = i833[3]
  i832.alignment = i833[4]
  i832.renderMode = i833[5]
  i832.sortMode = i833[6]
  i832.lengthScale = i833[7]
  i832.velocityScale = i833[8]
  i832.cameraVelocityScale = i833[9]
  i832.normalDirection = i833[10]
  i832.sortingFudge = i833[11]
  i832.minParticleSize = i833[12]
  i832.maxParticleSize = i833[13]
  i832.pivot = new pc.Vec3( i833[14], i833[15], i833[16] )
  request.r(i833[17], i833[18], 0, i832, 'trailMaterial')
  i832.applyActiveColorSpace = !!i833[19]
  i832.enabled = !!i833[20]
  request.r(i833[21], i833[22], 0, i832, 'sharedMaterial')
  var i835 = i833[23]
  var i834 = []
  for(var i = 0; i < i835.length; i += 2) {
  request.r(i835[i + 0], i835[i + 1], 2, i834, '')
  }
  i832.sharedMaterials = i834
  i832.receiveShadows = !!i833[24]
  i832.shadowCastingMode = i833[25]
  i832.sortingLayerID = i833[26]
  i832.sortingOrder = i833[27]
  i832.lightmapIndex = i833[28]
  i832.lightmapSceneIndex = i833[29]
  i832.lightmapScaleOffset = new pc.Vec4( i833[30], i833[31], i833[32], i833[33] )
  i832.lightProbeUsage = i833[34]
  i832.reflectionProbeUsage = i833[35]
  return i832
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D"] = function (request, data, root) {
  var i836 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D' )
  var i837 = data
  i836.bodyType = i837[0]
  request.r(i837[1], i837[2], 0, i836, 'material')
  i836.simulated = !!i837[3]
  i836.useAutoMass = !!i837[4]
  i836.mass = i837[5]
  i836.drag = i837[6]
  i836.angularDrag = i837[7]
  i836.gravityScale = i837[8]
  i836.collisionDetectionMode = i837[9]
  i836.sleepMode = i837[10]
  i836.constraints = i837[11]
  return i836
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i838 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i839 = data
  request.r(i839[0], i839[1], 0, i838, 'm_FirstSelected')
  i838.m_sendNavigationEvents = !!i839[2]
  i838.m_DragThreshold = i839[3]
  return i838
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i840 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i841 = data
  i840.m_HorizontalAxis = i841[0]
  i840.m_VerticalAxis = i841[1]
  i840.m_SubmitButton = i841[2]
  i840.m_CancelButton = i841[3]
  i840.m_InputActionsPerSecond = i841[4]
  i840.m_RepeatDelay = i841[5]
  i840.m_ForceModuleActive = !!i841[6]
  i840.m_SendPointerHoverToParent = !!i841[7]
  return i840
}

Deserializers["PlayableSettings"] = function (request, data, root) {
  var i842 = root || request.c( 'PlayableSettings' )
  var i843 = data
  i842.m_SkipMainMenu = !!i843[0]
  i842.m_UseCTAScreen = !!i843[1]
  i842.m_EndcardActivationSendsToStore = !!i843[2]
  i842.m_ShowEndcardAfterXTaps = !!i843[3]
  i842.m_TapsBeforeShowingEndcard = i843[4]
  return i842
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i844 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i845 = data
  i844.ambientIntensity = i845[0]
  i844.reflectionIntensity = i845[1]
  i844.ambientMode = i845[2]
  i844.ambientLight = new pc.Color(i845[3], i845[4], i845[5], i845[6])
  i844.ambientSkyColor = new pc.Color(i845[7], i845[8], i845[9], i845[10])
  i844.ambientGroundColor = new pc.Color(i845[11], i845[12], i845[13], i845[14])
  i844.ambientEquatorColor = new pc.Color(i845[15], i845[16], i845[17], i845[18])
  i844.fogColor = new pc.Color(i845[19], i845[20], i845[21], i845[22])
  i844.fogEndDistance = i845[23]
  i844.fogStartDistance = i845[24]
  i844.fogDensity = i845[25]
  i844.fog = !!i845[26]
  request.r(i845[27], i845[28], 0, i844, 'skybox')
  i844.fogMode = i845[29]
  var i847 = i845[30]
  var i846 = []
  for(var i = 0; i < i847.length; i += 1) {
    i846.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i847[i + 0]) );
  }
  i844.lightmaps = i846
  i844.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i845[31], i844.lightProbes)
  i844.lightmapsMode = i845[32]
  i844.mixedBakeMode = i845[33]
  i844.environmentLightingMode = i845[34]
  i844.ambientProbe = new pc.SphericalHarmonicsL2(i845[35])
  i844.referenceAmbientProbe = new pc.SphericalHarmonicsL2(i845[36])
  i844.useReferenceAmbientProbe = !!i845[37]
  request.r(i845[38], i845[39], 0, i844, 'customReflection')
  request.r(i845[40], i845[41], 0, i844, 'defaultReflection')
  i844.defaultReflectionMode = i845[42]
  i844.defaultReflectionResolution = i845[43]
  i844.sunLightObjectId = i845[44]
  i844.pixelLightCount = i845[45]
  i844.defaultReflectionHDR = !!i845[46]
  i844.hasLightDataAsset = !!i845[47]
  i844.hasManualGenerate = !!i845[48]
  return i844
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i850 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i851 = data
  request.r(i851[0], i851[1], 0, i850, 'lightmapColor')
  request.r(i851[2], i851[3], 0, i850, 'lightmapDirection')
  request.r(i851[4], i851[5], 0, i850, 'shadowMask')
  return i850
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i852 = root || new UnityEngine.LightProbes()
  var i853 = data
  return i852
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i860 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i861 = data
  var i863 = i861[0]
  var i862 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i863.length; i += 1) {
    i862.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i863[i + 0]));
  }
  i860.ShaderCompilationErrors = i862
  i860.name = i861[1]
  i860.guid = i861[2]
  var i865 = i861[3]
  var i864 = []
  for(var i = 0; i < i865.length; i += 1) {
    i864.push( i865[i + 0] );
  }
  i860.shaderDefinedKeywords = i864
  var i867 = i861[4]
  var i866 = []
  for(var i = 0; i < i867.length; i += 1) {
    i866.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i867[i + 0]) );
  }
  i860.passes = i866
  var i869 = i861[5]
  var i868 = []
  for(var i = 0; i < i869.length; i += 1) {
    i868.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i869[i + 0]) );
  }
  i860.usePasses = i868
  var i871 = i861[6]
  var i870 = []
  for(var i = 0; i < i871.length; i += 1) {
    i870.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i871[i + 0]) );
  }
  i860.defaultParameterValues = i870
  request.r(i861[7], i861[8], 0, i860, 'unityFallbackShader')
  i860.readDepth = !!i861[9]
  i860.hasDepthOnlyPass = !!i861[10]
  i860.isCreatedByShaderGraph = !!i861[11]
  i860.disableBatching = !!i861[12]
  i860.compiled = !!i861[13]
  return i860
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i874 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i875 = data
  i874.shaderName = i875[0]
  i874.errorMessage = i875[1]
  return i874
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i880 = root || new pc.UnityShaderPass()
  var i881 = data
  i880.id = i881[0]
  i880.subShaderIndex = i881[1]
  i880.name = i881[2]
  i880.passType = i881[3]
  i880.grabPassTextureName = i881[4]
  i880.usePass = !!i881[5]
  i880.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i881[6], i880.zTest)
  i880.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i881[7], i880.zWrite)
  i880.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i881[8], i880.culling)
  i880.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i881[9], i880.blending)
  i880.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i881[10], i880.alphaBlending)
  i880.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i881[11], i880.colorWriteMask)
  i880.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i881[12], i880.offsetUnits)
  i880.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i881[13], i880.offsetFactor)
  i880.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i881[14], i880.stencilRef)
  i880.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i881[15], i880.stencilReadMask)
  i880.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i881[16], i880.stencilWriteMask)
  i880.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i881[17], i880.stencilOp)
  i880.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i881[18], i880.stencilOpFront)
  i880.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i881[19], i880.stencilOpBack)
  var i883 = i881[20]
  var i882 = []
  for(var i = 0; i < i883.length; i += 1) {
    i882.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i883[i + 0]) );
  }
  i880.tags = i882
  var i885 = i881[21]
  var i884 = []
  for(var i = 0; i < i885.length; i += 1) {
    i884.push( i885[i + 0] );
  }
  i880.passDefinedKeywords = i884
  var i887 = i881[22]
  var i886 = []
  for(var i = 0; i < i887.length; i += 1) {
    i886.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i887[i + 0]) );
  }
  i880.passDefinedKeywordGroups = i886
  var i889 = i881[23]
  var i888 = []
  for(var i = 0; i < i889.length; i += 1) {
    i888.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i889[i + 0]) );
  }
  i880.variants = i888
  var i891 = i881[24]
  var i890 = []
  for(var i = 0; i < i891.length; i += 1) {
    i890.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i891[i + 0]) );
  }
  i880.excludedVariants = i890
  i880.hasDepthReader = !!i881[25]
  return i880
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i892 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i893 = data
  i892.val = i893[0]
  i892.name = i893[1]
  return i892
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i894 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i895 = data
  i894.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i895[0], i894.src)
  i894.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i895[1], i894.dst)
  i894.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i895[2], i894.op)
  return i894
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i896 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i897 = data
  i896.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i897[0], i896.pass)
  i896.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i897[1], i896.fail)
  i896.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i897[2], i896.zFail)
  i896.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i897[3], i896.comp)
  return i896
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i900 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i901 = data
  i900.name = i901[0]
  i900.value = i901[1]
  return i900
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i904 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i905 = data
  var i907 = i905[0]
  var i906 = []
  for(var i = 0; i < i907.length; i += 1) {
    i906.push( i907[i + 0] );
  }
  i904.keywords = i906
  i904.hasDiscard = !!i905[1]
  return i904
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i910 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i911 = data
  i910.passId = i911[0]
  i910.subShaderIndex = i911[1]
  var i913 = i911[2]
  var i912 = []
  for(var i = 0; i < i913.length; i += 1) {
    i912.push( i913[i + 0] );
  }
  i910.keywords = i912
  i910.vertexProgram = i911[3]
  i910.fragmentProgram = i911[4]
  i910.exportedForWebGl2 = !!i911[5]
  i910.readDepth = !!i911[6]
  return i910
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i916 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i917 = data
  request.r(i917[0], i917[1], 0, i916, 'shader')
  i916.pass = i917[2]
  return i916
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i920 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i921 = data
  i920.name = i921[0]
  i920.type = i921[1]
  i920.value = new pc.Vec4( i921[2], i921[3], i921[4], i921[5] )
  i920.textureValue = i921[6]
  i920.shaderPropertyFlag = i921[7]
  return i920
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i922 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i923 = data
  i922.name = i923[0]
  request.r(i923[1], i923[2], 0, i922, 'texture')
  i922.aabb = i923[3]
  i922.vertices = i923[4]
  i922.triangles = i923[5]
  i922.textureRect = UnityEngine.Rect.MinMaxRect(i923[6], i923[7], i923[8], i923[9])
  i922.packedRect = UnityEngine.Rect.MinMaxRect(i923[10], i923[11], i923[12], i923[13])
  i922.border = new pc.Vec4( i923[14], i923[15], i923[16], i923[17] )
  i922.transparency = i923[18]
  i922.bounds = i923[19]
  i922.pixelsPerUnit = i923[20]
  i922.textureWidth = i923[21]
  i922.textureHeight = i923[22]
  i922.nativeSize = new pc.Vec2( i923[23], i923[24] )
  i922.pivot = new pc.Vec2( i923[25], i923[26] )
  i922.textureRectOffset = new pc.Vec2( i923[27], i923[28] )
  return i922
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i924 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i925 = data
  i924.name = i925[0]
  return i924
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i926 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i927 = data
  i926.name = i927[0]
  i926.wrapMode = i927[1]
  i926.isLooping = !!i927[2]
  i926.length = i927[3]
  var i929 = i927[4]
  var i928 = []
  for(var i = 0; i < i929.length; i += 1) {
    i928.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i929[i + 0]) );
  }
  i926.curves = i928
  var i931 = i927[5]
  var i930 = []
  for(var i = 0; i < i931.length; i += 1) {
    i930.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i931[i + 0]) );
  }
  i926.events = i930
  i926.halfPrecision = !!i927[6]
  i926._frameRate = i927[7]
  i926.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i927[8], i926.localBounds)
  i926.hasMuscleCurves = !!i927[9]
  var i933 = i927[10]
  var i932 = []
  for(var i = 0; i < i933.length; i += 1) {
    i932.push( i933[i + 0] );
  }
  i926.clipMuscleConstant = i932
  i926.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i927[11], i926.clipBindingConstant)
  return i926
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i936 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i937 = data
  i936.path = i937[0]
  i936.hash = i937[1]
  i936.componentType = i937[2]
  i936.property = i937[3]
  i936.keys = i937[4]
  var i939 = i937[5]
  var i938 = []
  for(var i = 0; i < i939.length; i += 1) {
    i938.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i939[i + 0]) );
  }
  i936.objectReferenceKeys = i938
  return i936
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i942 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i943 = data
  i942.time = i943[0]
  request.r(i943[1], i943[2], 0, i942, 'value')
  return i942
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i946 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i947 = data
  i946.functionName = i947[0]
  i946.floatParameter = i947[1]
  i946.intParameter = i947[2]
  i946.stringParameter = i947[3]
  request.r(i947[4], i947[5], 0, i946, 'objectReferenceParameter')
  i946.time = i947[6]
  return i946
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i948 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i949 = data
  i948.center = new pc.Vec3( i949[0], i949[1], i949[2] )
  i948.extends = new pc.Vec3( i949[3], i949[4], i949[5] )
  return i948
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i952 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i953 = data
  var i955 = i953[0]
  var i954 = []
  for(var i = 0; i < i955.length; i += 1) {
    i954.push( i955[i + 0] );
  }
  i952.genericBindings = i954
  var i957 = i953[1]
  var i956 = []
  for(var i = 0; i < i957.length; i += 1) {
    i956.push( i957[i + 0] );
  }
  i952.pptrCurveMapping = i956
  return i952
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i958 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i959 = data
  i958.name = i959[0]
  i958.ascent = i959[1]
  i958.originalLineHeight = i959[2]
  i958.fontSize = i959[3]
  var i961 = i959[4]
  var i960 = []
  for(var i = 0; i < i961.length; i += 1) {
    i960.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i961[i + 0]) );
  }
  i958.characterInfo = i960
  request.r(i959[5], i959[6], 0, i958, 'texture')
  i958.originalFontSize = i959[7]
  return i958
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i964 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i965 = data
  i964.index = i965[0]
  i964.advance = i965[1]
  i964.bearing = i965[2]
  i964.glyphWidth = i965[3]
  i964.glyphHeight = i965[4]
  i964.minX = i965[5]
  i964.maxX = i965[6]
  i964.minY = i965[7]
  i964.maxY = i965[8]
  i964.uvBottomLeftX = i965[9]
  i964.uvBottomLeftY = i965[10]
  i964.uvBottomRightX = i965[11]
  i964.uvBottomRightY = i965[12]
  i964.uvTopLeftX = i965[13]
  i964.uvTopLeftY = i965[14]
  i964.uvTopRightX = i965[15]
  i964.uvTopRightY = i965[16]
  return i964
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i966 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i967 = data
  i966.name = i967[0]
  var i969 = i967[1]
  var i968 = []
  for(var i = 0; i < i969.length; i += 1) {
    i968.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i969[i + 0]) );
  }
  i966.layers = i968
  var i971 = i967[2]
  var i970 = []
  for(var i = 0; i < i971.length; i += 1) {
    i970.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i971[i + 0]) );
  }
  i966.parameters = i970
  i966.animationClips = i967[3]
  i966.avatarUnsupported = i967[4]
  return i966
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i974 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i975 = data
  i974.name = i975[0]
  i974.defaultWeight = i975[1]
  i974.blendingMode = i975[2]
  i974.avatarMask = i975[3]
  i974.syncedLayerIndex = i975[4]
  i974.syncedLayerAffectsTiming = !!i975[5]
  i974.syncedLayers = i975[6]
  i974.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i975[7], i974.stateMachine)
  return i974
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i976 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i977 = data
  i976.id = i977[0]
  i976.name = i977[1]
  i976.path = i977[2]
  var i979 = i977[3]
  var i978 = []
  for(var i = 0; i < i979.length; i += 1) {
    i978.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i979[i + 0]) );
  }
  i976.states = i978
  var i981 = i977[4]
  var i980 = []
  for(var i = 0; i < i981.length; i += 1) {
    i980.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i981[i + 0]) );
  }
  i976.machines = i980
  var i983 = i977[5]
  var i982 = []
  for(var i = 0; i < i983.length; i += 1) {
    i982.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i983[i + 0]) );
  }
  i976.entryStateTransitions = i982
  var i985 = i977[6]
  var i984 = []
  for(var i = 0; i < i985.length; i += 1) {
    i984.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i985[i + 0]) );
  }
  i976.exitStateTransitions = i984
  var i987 = i977[7]
  var i986 = []
  for(var i = 0; i < i987.length; i += 1) {
    i986.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i987[i + 0]) );
  }
  i976.anyStateTransitions = i986
  i976.defaultStateId = i977[8]
  return i976
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i990 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i991 = data
  i990.id = i991[0]
  i990.name = i991[1]
  i990.cycleOffset = i991[2]
  i990.cycleOffsetParameter = i991[3]
  i990.cycleOffsetParameterActive = !!i991[4]
  i990.mirror = !!i991[5]
  i990.mirrorParameter = i991[6]
  i990.mirrorParameterActive = !!i991[7]
  i990.motionId = i991[8]
  i990.nameHash = i991[9]
  i990.fullPathHash = i991[10]
  i990.speed = i991[11]
  i990.speedParameter = i991[12]
  i990.speedParameterActive = !!i991[13]
  i990.tag = i991[14]
  i990.tagHash = i991[15]
  i990.writeDefaultValues = !!i991[16]
  var i993 = i991[17]
  var i992 = []
  for(var i = 0; i < i993.length; i += 2) {
  request.r(i993[i + 0], i993[i + 1], 2, i992, '')
  }
  i990.behaviours = i992
  var i995 = i991[18]
  var i994 = []
  for(var i = 0; i < i995.length; i += 1) {
    i994.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i995[i + 0]) );
  }
  i990.transitions = i994
  return i990
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i1000 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i1001 = data
  i1000.fullPath = i1001[0]
  i1000.canTransitionToSelf = !!i1001[1]
  i1000.duration = i1001[2]
  i1000.exitTime = i1001[3]
  i1000.hasExitTime = !!i1001[4]
  i1000.hasFixedDuration = !!i1001[5]
  i1000.interruptionSource = i1001[6]
  i1000.offset = i1001[7]
  i1000.orderedInterruption = !!i1001[8]
  i1000.destinationStateId = i1001[9]
  i1000.isExit = !!i1001[10]
  i1000.mute = !!i1001[11]
  i1000.solo = !!i1001[12]
  var i1003 = i1001[13]
  var i1002 = []
  for(var i = 0; i < i1003.length; i += 1) {
    i1002.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1003[i + 0]) );
  }
  i1000.conditions = i1002
  return i1000
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i1006 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i1007 = data
  i1006.mode = i1007[0]
  i1006.parameter = i1007[1]
  i1006.threshold = i1007[2]
  return i1006
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i1012 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i1013 = data
  i1012.destinationStateId = i1013[0]
  i1012.isExit = !!i1013[1]
  i1012.mute = !!i1013[2]
  i1012.solo = !!i1013[3]
  var i1015 = i1013[4]
  var i1014 = []
  for(var i = 0; i < i1015.length; i += 1) {
    i1014.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1015[i + 0]) );
  }
  i1012.conditions = i1014
  return i1012
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i1018 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i1019 = data
  i1018.defaultBool = !!i1019[0]
  i1018.defaultFloat = i1019[1]
  i1018.defaultInt = i1019[2]
  i1018.name = i1019[3]
  i1018.nameHash = i1019[4]
  i1018.type = i1019[5]
  return i1018
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1020 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1021 = data
  i1020.name = i1021[0]
  i1020.bytes64 = i1021[1]
  i1020.data = i1021[2]
  return i1020
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i1022 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i1023 = data
  request.r(i1023[0], i1023[1], 0, i1022, 'atlas')
  i1022.normalStyle = i1023[2]
  i1022.normalSpacingOffset = i1023[3]
  i1022.boldStyle = i1023[4]
  i1022.boldSpacing = i1023[5]
  i1022.italicStyle = i1023[6]
  i1022.tabSize = i1023[7]
  i1022.hashCode = i1023[8]
  request.r(i1023[9], i1023[10], 0, i1022, 'material')
  i1022.materialHashCode = i1023[11]
  i1022.m_Version = i1023[12]
  i1022.m_SourceFontFileGUID = i1023[13]
  request.r(i1023[14], i1023[15], 0, i1022, 'm_SourceFontFile_EditorRef')
  request.r(i1023[16], i1023[17], 0, i1022, 'm_SourceFontFile')
  i1022.m_AtlasPopulationMode = i1023[18]
  i1022.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1023[19], i1022.m_FaceInfo)
  var i1025 = i1023[20]
  var i1024 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i1025.length; i += 1) {
    i1024.add(request.d('UnityEngine.TextCore.Glyph', i1025[i + 0]));
  }
  i1022.m_GlyphTable = i1024
  var i1027 = i1023[21]
  var i1026 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i1027.length; i += 1) {
    i1026.add(request.d('TMPro.TMP_Character', i1027[i + 0]));
  }
  i1022.m_CharacterTable = i1026
  var i1029 = i1023[22]
  var i1028 = []
  for(var i = 0; i < i1029.length; i += 2) {
  request.r(i1029[i + 0], i1029[i + 1], 2, i1028, '')
  }
  i1022.m_AtlasTextures = i1028
  i1022.m_AtlasTextureIndex = i1023[23]
  i1022.m_IsMultiAtlasTexturesEnabled = !!i1023[24]
  i1022.m_ClearDynamicDataOnBuild = !!i1023[25]
  var i1031 = i1023[26]
  var i1030 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1031.length; i += 1) {
    i1030.add(request.d('UnityEngine.TextCore.GlyphRect', i1031[i + 0]));
  }
  i1022.m_UsedGlyphRects = i1030
  var i1033 = i1023[27]
  var i1032 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1033.length; i += 1) {
    i1032.add(request.d('UnityEngine.TextCore.GlyphRect', i1033[i + 0]));
  }
  i1022.m_FreeGlyphRects = i1032
  i1022.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i1023[28], i1022.m_fontInfo)
  i1022.m_AtlasWidth = i1023[29]
  i1022.m_AtlasHeight = i1023[30]
  i1022.m_AtlasPadding = i1023[31]
  i1022.m_AtlasRenderMode = i1023[32]
  var i1035 = i1023[33]
  var i1034 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i1035.length; i += 1) {
    i1034.add(request.d('TMPro.TMP_Glyph', i1035[i + 0]));
  }
  i1022.m_glyphInfoList = i1034
  i1022.m_KerningTable = request.d('TMPro.KerningTable', i1023[34], i1022.m_KerningTable)
  i1022.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i1023[35], i1022.m_FontFeatureTable)
  var i1037 = i1023[36]
  var i1036 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1037.length; i += 2) {
  request.r(i1037[i + 0], i1037[i + 1], 1, i1036, '')
  }
  i1022.fallbackFontAssets = i1036
  var i1039 = i1023[37]
  var i1038 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1039.length; i += 2) {
  request.r(i1039[i + 0], i1039[i + 1], 1, i1038, '')
  }
  i1022.m_FallbackFontAssetTable = i1038
  i1022.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i1023[38], i1022.m_CreationSettings)
  var i1041 = i1023[39]
  var i1040 = []
  for(var i = 0; i < i1041.length; i += 1) {
    i1040.push( request.d('TMPro.TMP_FontWeightPair', i1041[i + 0]) );
  }
  i1022.m_FontWeightTable = i1040
  var i1043 = i1023[40]
  var i1042 = []
  for(var i = 0; i < i1043.length; i += 1) {
    i1042.push( request.d('TMPro.TMP_FontWeightPair', i1043[i + 0]) );
  }
  i1022.fontWeights = i1042
  return i1022
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i1044 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i1045 = data
  i1044.m_FaceIndex = i1045[0]
  i1044.m_FamilyName = i1045[1]
  i1044.m_StyleName = i1045[2]
  i1044.m_PointSize = i1045[3]
  i1044.m_Scale = i1045[4]
  i1044.m_UnitsPerEM = i1045[5]
  i1044.m_LineHeight = i1045[6]
  i1044.m_AscentLine = i1045[7]
  i1044.m_CapLine = i1045[8]
  i1044.m_MeanLine = i1045[9]
  i1044.m_Baseline = i1045[10]
  i1044.m_DescentLine = i1045[11]
  i1044.m_SuperscriptOffset = i1045[12]
  i1044.m_SuperscriptSize = i1045[13]
  i1044.m_SubscriptOffset = i1045[14]
  i1044.m_SubscriptSize = i1045[15]
  i1044.m_UnderlineOffset = i1045[16]
  i1044.m_UnderlineThickness = i1045[17]
  i1044.m_StrikethroughOffset = i1045[18]
  i1044.m_StrikethroughThickness = i1045[19]
  i1044.m_TabWidth = i1045[20]
  return i1044
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i1048 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i1049 = data
  i1048.m_Index = i1049[0]
  i1048.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1049[1], i1048.m_Metrics)
  i1048.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1049[2], i1048.m_GlyphRect)
  i1048.m_Scale = i1049[3]
  i1048.m_AtlasIndex = i1049[4]
  i1048.m_ClassDefinitionType = i1049[5]
  return i1048
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i1050 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i1051 = data
  i1050.m_Width = i1051[0]
  i1050.m_Height = i1051[1]
  i1050.m_HorizontalBearingX = i1051[2]
  i1050.m_HorizontalBearingY = i1051[3]
  i1050.m_HorizontalAdvance = i1051[4]
  return i1050
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i1052 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i1053 = data
  i1052.m_X = i1053[0]
  i1052.m_Y = i1053[1]
  i1052.m_Width = i1053[2]
  i1052.m_Height = i1053[3]
  return i1052
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i1056 = root || request.c( 'TMPro.TMP_Character' )
  var i1057 = data
  i1056.m_ElementType = i1057[0]
  i1056.m_Unicode = i1057[1]
  i1056.m_GlyphIndex = i1057[2]
  i1056.m_Scale = i1057[3]
  return i1056
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i1062 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i1063 = data
  i1062.Name = i1063[0]
  i1062.PointSize = i1063[1]
  i1062.Scale = i1063[2]
  i1062.CharacterCount = i1063[3]
  i1062.LineHeight = i1063[4]
  i1062.Baseline = i1063[5]
  i1062.Ascender = i1063[6]
  i1062.CapHeight = i1063[7]
  i1062.Descender = i1063[8]
  i1062.CenterLine = i1063[9]
  i1062.SuperscriptOffset = i1063[10]
  i1062.SubscriptOffset = i1063[11]
  i1062.SubSize = i1063[12]
  i1062.Underline = i1063[13]
  i1062.UnderlineThickness = i1063[14]
  i1062.strikethrough = i1063[15]
  i1062.strikethroughThickness = i1063[16]
  i1062.TabWidth = i1063[17]
  i1062.Padding = i1063[18]
  i1062.AtlasWidth = i1063[19]
  i1062.AtlasHeight = i1063[20]
  return i1062
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i1066 = root || request.c( 'TMPro.TMP_Glyph' )
  var i1067 = data
  i1066.id = i1067[0]
  i1066.x = i1067[1]
  i1066.y = i1067[2]
  i1066.width = i1067[3]
  i1066.height = i1067[4]
  i1066.xOffset = i1067[5]
  i1066.yOffset = i1067[6]
  i1066.xAdvance = i1067[7]
  i1066.scale = i1067[8]
  return i1066
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i1068 = root || request.c( 'TMPro.KerningTable' )
  var i1069 = data
  var i1071 = i1069[0]
  var i1070 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i1071.length; i += 1) {
    i1070.add(request.d('TMPro.KerningPair', i1071[i + 0]));
  }
  i1068.kerningPairs = i1070
  return i1068
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i1074 = root || request.c( 'TMPro.KerningPair' )
  var i1075 = data
  i1074.xOffset = i1075[0]
  i1074.m_FirstGlyph = i1075[1]
  i1074.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1075[2], i1074.m_FirstGlyphAdjustments)
  i1074.m_SecondGlyph = i1075[3]
  i1074.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1075[4], i1074.m_SecondGlyphAdjustments)
  i1074.m_IgnoreSpacingAdjustments = !!i1075[5]
  return i1074
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i1076 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i1077 = data
  var i1079 = i1077[0]
  var i1078 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i1079.length; i += 1) {
    i1078.add(request.d('TMPro.TMP_GlyphPairAdjustmentRecord', i1079[i + 0]));
  }
  i1076.m_GlyphPairAdjustmentRecords = i1078
  return i1076
}

Deserializers["TMPro.TMP_GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i1082 = root || request.c( 'TMPro.TMP_GlyphPairAdjustmentRecord' )
  var i1083 = data
  i1082.m_FirstAdjustmentRecord = request.d('TMPro.TMP_GlyphAdjustmentRecord', i1083[0], i1082.m_FirstAdjustmentRecord)
  i1082.m_SecondAdjustmentRecord = request.d('TMPro.TMP_GlyphAdjustmentRecord', i1083[1], i1082.m_SecondAdjustmentRecord)
  i1082.m_FeatureLookupFlags = i1083[2]
  return i1082
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i1086 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i1087 = data
  i1086.sourceFontFileName = i1087[0]
  i1086.sourceFontFileGUID = i1087[1]
  i1086.pointSizeSamplingMode = i1087[2]
  i1086.pointSize = i1087[3]
  i1086.padding = i1087[4]
  i1086.packingMode = i1087[5]
  i1086.atlasWidth = i1087[6]
  i1086.atlasHeight = i1087[7]
  i1086.characterSetSelectionMode = i1087[8]
  i1086.characterSequence = i1087[9]
  i1086.referencedFontAssetGUID = i1087[10]
  i1086.referencedTextAssetGUID = i1087[11]
  i1086.fontStyle = i1087[12]
  i1086.fontStyleModifier = i1087[13]
  i1086.renderMode = i1087[14]
  i1086.includeFontFeatures = !!i1087[15]
  return i1086
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i1090 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i1091 = data
  request.r(i1091[0], i1091[1], 0, i1090, 'regularTypeface')
  request.r(i1091[2], i1091[3], 0, i1090, 'italicTypeface')
  return i1090
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i1092 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i1093 = data
  i1092.useSafeMode = !!i1093[0]
  i1092.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i1093[1], i1092.safeModeOptions)
  i1092.timeScale = i1093[2]
  i1092.unscaledTimeScale = i1093[3]
  i1092.useSmoothDeltaTime = !!i1093[4]
  i1092.maxSmoothUnscaledTime = i1093[5]
  i1092.rewindCallbackMode = i1093[6]
  i1092.showUnityEditorReport = !!i1093[7]
  i1092.logBehaviour = i1093[8]
  i1092.drawGizmos = !!i1093[9]
  i1092.defaultRecyclable = !!i1093[10]
  i1092.defaultAutoPlay = i1093[11]
  i1092.defaultUpdateType = i1093[12]
  i1092.defaultTimeScaleIndependent = !!i1093[13]
  i1092.defaultEaseType = i1093[14]
  i1092.defaultEaseOvershootOrAmplitude = i1093[15]
  i1092.defaultEasePeriod = i1093[16]
  i1092.defaultAutoKill = !!i1093[17]
  i1092.defaultLoopType = i1093[18]
  i1092.debugMode = !!i1093[19]
  i1092.debugStoreTargetId = !!i1093[20]
  i1092.showPreviewPanel = !!i1093[21]
  i1092.storeSettingsLocation = i1093[22]
  i1092.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i1093[23], i1092.modules)
  i1092.createASMDEF = !!i1093[24]
  i1092.showPlayingTweens = !!i1093[25]
  i1092.showPausedTweens = !!i1093[26]
  return i1092
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i1094 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i1095 = data
  i1094.logBehaviour = i1095[0]
  i1094.nestedTweenFailureBehaviour = i1095[1]
  return i1094
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i1096 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i1097 = data
  i1096.showPanel = !!i1097[0]
  i1096.audioEnabled = !!i1097[1]
  i1096.physicsEnabled = !!i1097[2]
  i1096.physics2DEnabled = !!i1097[3]
  i1096.spriteEnabled = !!i1097[4]
  i1096.uiEnabled = !!i1097[5]
  i1096.textMeshProEnabled = !!i1097[6]
  i1096.tk2DEnabled = !!i1097[7]
  i1096.deAudioEnabled = !!i1097[8]
  i1096.deUnityExtendedEnabled = !!i1097[9]
  i1096.epoOutlineEnabled = !!i1097[10]
  return i1096
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i1098 = root || request.c( 'TMPro.TMP_Settings' )
  var i1099 = data
  i1098.m_enableWordWrapping = !!i1099[0]
  i1098.m_enableKerning = !!i1099[1]
  i1098.m_enableExtraPadding = !!i1099[2]
  i1098.m_enableTintAllSprites = !!i1099[3]
  i1098.m_enableParseEscapeCharacters = !!i1099[4]
  i1098.m_EnableRaycastTarget = !!i1099[5]
  i1098.m_GetFontFeaturesAtRuntime = !!i1099[6]
  i1098.m_missingGlyphCharacter = i1099[7]
  i1098.m_warningsDisabled = !!i1099[8]
  request.r(i1099[9], i1099[10], 0, i1098, 'm_defaultFontAsset')
  i1098.m_defaultFontAssetPath = i1099[11]
  i1098.m_defaultFontSize = i1099[12]
  i1098.m_defaultAutoSizeMinRatio = i1099[13]
  i1098.m_defaultAutoSizeMaxRatio = i1099[14]
  i1098.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i1099[15], i1099[16] )
  i1098.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i1099[17], i1099[18] )
  i1098.m_autoSizeTextContainer = !!i1099[19]
  i1098.m_IsTextObjectScaleStatic = !!i1099[20]
  var i1101 = i1099[21]
  var i1100 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1101.length; i += 2) {
  request.r(i1101[i + 0], i1101[i + 1], 1, i1100, '')
  }
  i1098.m_fallbackFontAssets = i1100
  i1098.m_matchMaterialPreset = !!i1099[22]
  request.r(i1099[23], i1099[24], 0, i1098, 'm_defaultSpriteAsset')
  i1098.m_defaultSpriteAssetPath = i1099[25]
  i1098.m_enableEmojiSupport = !!i1099[26]
  i1098.m_MissingCharacterSpriteUnicode = i1099[27]
  i1098.m_defaultColorGradientPresetsPath = i1099[28]
  request.r(i1099[29], i1099[30], 0, i1098, 'm_defaultStyleSheet')
  i1098.m_StyleSheetsResourcePath = i1099[31]
  request.r(i1099[32], i1099[33], 0, i1098, 'm_leadingCharacters')
  request.r(i1099[34], i1099[35], 0, i1098, 'm_followingCharacters')
  i1098.m_UseModernHangulLineBreakingRules = !!i1099[36]
  return i1098
}

Deserializers["TMPro.TMP_GlyphAdjustmentRecord"] = function (request, data, root) {
  var i1102 = root || request.c( 'TMPro.TMP_GlyphAdjustmentRecord' )
  var i1103 = data
  i1102.m_GlyphIndex = i1103[0]
  i1102.m_GlyphValueRecord = request.d('TMPro.TMP_GlyphValueRecord', i1103[1], i1102.m_GlyphValueRecord)
  return i1102
}

Deserializers["TMPro.TMP_GlyphValueRecord"] = function (request, data, root) {
  var i1104 = root || request.c( 'TMPro.TMP_GlyphValueRecord' )
  var i1105 = data
  i1104.m_XPlacement = i1105[0]
  i1104.m_YPlacement = i1105[1]
  i1104.m_XAdvance = i1105[2]
  i1104.m_YAdvance = i1105[3]
  return i1104
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i1106 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i1107 = data
  request.r(i1107[0], i1107[1], 0, i1106, 'spriteSheet')
  var i1109 = i1107[2]
  var i1108 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i1109.length; i += 1) {
    i1108.add(request.d('TMPro.TMP_Sprite', i1109[i + 0]));
  }
  i1106.spriteInfoList = i1108
  var i1111 = i1107[3]
  var i1110 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i1111.length; i += 2) {
  request.r(i1111[i + 0], i1111[i + 1], 1, i1110, '')
  }
  i1106.fallbackSpriteAssets = i1110
  i1106.hashCode = i1107[4]
  request.r(i1107[5], i1107[6], 0, i1106, 'material')
  i1106.materialHashCode = i1107[7]
  i1106.m_Version = i1107[8]
  i1106.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1107[9], i1106.m_FaceInfo)
  var i1113 = i1107[10]
  var i1112 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i1113.length; i += 1) {
    i1112.add(request.d('TMPro.TMP_SpriteCharacter', i1113[i + 0]));
  }
  i1106.m_SpriteCharacterTable = i1112
  var i1115 = i1107[11]
  var i1114 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i1115.length; i += 1) {
    i1114.add(request.d('TMPro.TMP_SpriteGlyph', i1115[i + 0]));
  }
  i1106.m_SpriteGlyphTable = i1114
  return i1106
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i1118 = root || request.c( 'TMPro.TMP_Sprite' )
  var i1119 = data
  i1118.name = i1119[0]
  i1118.hashCode = i1119[1]
  i1118.unicode = i1119[2]
  i1118.pivot = new pc.Vec2( i1119[3], i1119[4] )
  request.r(i1119[5], i1119[6], 0, i1118, 'sprite')
  i1118.id = i1119[7]
  i1118.x = i1119[8]
  i1118.y = i1119[9]
  i1118.width = i1119[10]
  i1118.height = i1119[11]
  i1118.xOffset = i1119[12]
  i1118.yOffset = i1119[13]
  i1118.xAdvance = i1119[14]
  i1118.scale = i1119[15]
  return i1118
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i1124 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i1125 = data
  i1124.m_Name = i1125[0]
  i1124.m_HashCode = i1125[1]
  i1124.m_ElementType = i1125[2]
  i1124.m_Unicode = i1125[3]
  i1124.m_GlyphIndex = i1125[4]
  i1124.m_Scale = i1125[5]
  return i1124
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i1128 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i1129 = data
  request.r(i1129[0], i1129[1], 0, i1128, 'sprite')
  i1128.m_Index = i1129[2]
  i1128.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1129[3], i1128.m_Metrics)
  i1128.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1129[4], i1128.m_GlyphRect)
  i1128.m_Scale = i1129[5]
  i1128.m_AtlasIndex = i1129[6]
  i1128.m_ClassDefinitionType = i1129[7]
  return i1128
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i1130 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i1131 = data
  var i1133 = i1131[0]
  var i1132 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i1133.length; i += 1) {
    i1132.add(request.d('TMPro.TMP_Style', i1133[i + 0]));
  }
  i1130.m_StyleList = i1132
  return i1130
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i1136 = root || request.c( 'TMPro.TMP_Style' )
  var i1137 = data
  i1136.m_Name = i1137[0]
  i1136.m_HashCode = i1137[1]
  i1136.m_OpeningDefinition = i1137[2]
  i1136.m_ClosingDefinition = i1137[3]
  i1136.m_OpeningTagArray = i1137[4]
  i1136.m_ClosingTagArray = i1137[5]
  i1136.m_OpeningTagUnicodeArray = i1137[6]
  i1136.m_ClosingTagUnicodeArray = i1137[7]
  return i1136
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1138 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1139 = data
  var i1141 = i1139[0]
  var i1140 = []
  for(var i = 0; i < i1141.length; i += 1) {
    i1140.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1141[i + 0]) );
  }
  i1138.files = i1140
  i1138.componentToPrefabIds = i1139[1]
  return i1138
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1144 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1145 = data
  i1144.path = i1145[0]
  request.r(i1145[1], i1145[2], 0, i1144, 'unityObject')
  return i1144
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1146 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1147 = data
  var i1149 = i1147[0]
  var i1148 = []
  for(var i = 0; i < i1149.length; i += 1) {
    i1148.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1149[i + 0]) );
  }
  i1146.scriptsExecutionOrder = i1148
  var i1151 = i1147[1]
  var i1150 = []
  for(var i = 0; i < i1151.length; i += 1) {
    i1150.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1151[i + 0]) );
  }
  i1146.sortingLayers = i1150
  var i1153 = i1147[2]
  var i1152 = []
  for(var i = 0; i < i1153.length; i += 1) {
    i1152.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1153[i + 0]) );
  }
  i1146.cullingLayers = i1152
  i1146.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1147[3], i1146.timeSettings)
  i1146.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1147[4], i1146.physicsSettings)
  i1146.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1147[5], i1146.physics2DSettings)
  i1146.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1147[6], i1146.qualitySettings)
  i1146.enableRealtimeShadows = !!i1147[7]
  i1146.enableAutoInstancing = !!i1147[8]
  i1146.enableStaticBatching = !!i1147[9]
  i1146.enableDynamicBatching = !!i1147[10]
  i1146.lightmapEncodingQuality = i1147[11]
  i1146.desiredColorSpace = i1147[12]
  var i1155 = i1147[13]
  var i1154 = []
  for(var i = 0; i < i1155.length; i += 1) {
    i1154.push( i1155[i + 0] );
  }
  i1146.allTags = i1154
  return i1146
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1158 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1159 = data
  i1158.name = i1159[0]
  i1158.value = i1159[1]
  return i1158
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1162 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1163 = data
  i1162.id = i1163[0]
  i1162.name = i1163[1]
  i1162.value = i1163[2]
  return i1162
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1166 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1167 = data
  i1166.id = i1167[0]
  i1166.name = i1167[1]
  return i1166
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1168 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1169 = data
  i1168.fixedDeltaTime = i1169[0]
  i1168.maximumDeltaTime = i1169[1]
  i1168.timeScale = i1169[2]
  i1168.maximumParticleTimestep = i1169[3]
  return i1168
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1170 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1171 = data
  i1170.gravity = new pc.Vec3( i1171[0], i1171[1], i1171[2] )
  i1170.defaultSolverIterations = i1171[3]
  i1170.bounceThreshold = i1171[4]
  i1170.autoSyncTransforms = !!i1171[5]
  i1170.autoSimulation = !!i1171[6]
  var i1173 = i1171[7]
  var i1172 = []
  for(var i = 0; i < i1173.length; i += 1) {
    i1172.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1173[i + 0]) );
  }
  i1170.collisionMatrix = i1172
  return i1170
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1176 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1177 = data
  i1176.enabled = !!i1177[0]
  i1176.layerId = i1177[1]
  i1176.otherLayerId = i1177[2]
  return i1176
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1178 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1179 = data
  request.r(i1179[0], i1179[1], 0, i1178, 'material')
  i1178.gravity = new pc.Vec2( i1179[2], i1179[3] )
  i1178.positionIterations = i1179[4]
  i1178.velocityIterations = i1179[5]
  i1178.velocityThreshold = i1179[6]
  i1178.maxLinearCorrection = i1179[7]
  i1178.maxAngularCorrection = i1179[8]
  i1178.maxTranslationSpeed = i1179[9]
  i1178.maxRotationSpeed = i1179[10]
  i1178.baumgarteScale = i1179[11]
  i1178.baumgarteTOIScale = i1179[12]
  i1178.timeToSleep = i1179[13]
  i1178.linearSleepTolerance = i1179[14]
  i1178.angularSleepTolerance = i1179[15]
  i1178.defaultContactOffset = i1179[16]
  i1178.autoSimulation = !!i1179[17]
  i1178.queriesHitTriggers = !!i1179[18]
  i1178.queriesStartInColliders = !!i1179[19]
  i1178.callbacksOnDisable = !!i1179[20]
  i1178.reuseCollisionCallbacks = !!i1179[21]
  i1178.autoSyncTransforms = !!i1179[22]
  var i1181 = i1179[23]
  var i1180 = []
  for(var i = 0; i < i1181.length; i += 1) {
    i1180.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1181[i + 0]) );
  }
  i1178.collisionMatrix = i1180
  return i1178
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1184 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1185 = data
  i1184.enabled = !!i1185[0]
  i1184.layerId = i1185[1]
  i1184.otherLayerId = i1185[2]
  return i1184
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1186 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1187 = data
  var i1189 = i1187[0]
  var i1188 = []
  for(var i = 0; i < i1189.length; i += 1) {
    i1188.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1189[i + 0]) );
  }
  i1186.qualityLevels = i1188
  var i1191 = i1187[1]
  var i1190 = []
  for(var i = 0; i < i1191.length; i += 1) {
    i1190.push( i1191[i + 0] );
  }
  i1186.names = i1190
  i1186.shadows = i1187[2]
  i1186.anisotropicFiltering = i1187[3]
  i1186.antiAliasing = i1187[4]
  i1186.lodBias = i1187[5]
  i1186.shadowCascades = i1187[6]
  i1186.shadowDistance = i1187[7]
  i1186.shadowmaskMode = i1187[8]
  i1186.shadowProjection = i1187[9]
  i1186.shadowResolution = i1187[10]
  i1186.softParticles = !!i1187[11]
  i1186.softVegetation = !!i1187[12]
  i1186.activeColorSpace = i1187[13]
  i1186.desiredColorSpace = i1187[14]
  i1186.masterTextureLimit = i1187[15]
  i1186.maxQueuedFrames = i1187[16]
  i1186.particleRaycastBudget = i1187[17]
  i1186.pixelLightCount = i1187[18]
  i1186.realtimeReflectionProbes = !!i1187[19]
  i1186.shadowCascade2Split = i1187[20]
  i1186.shadowCascade4Split = new pc.Vec3( i1187[21], i1187[22], i1187[23] )
  i1186.streamingMipmapsActive = !!i1187[24]
  i1186.vSyncCount = i1187[25]
  i1186.asyncUploadBufferSize = i1187[26]
  i1186.asyncUploadTimeSlice = i1187[27]
  i1186.billboardsFaceCameraPosition = !!i1187[28]
  i1186.shadowNearPlaneOffset = i1187[29]
  i1186.streamingMipmapsMemoryBudget = i1187[30]
  i1186.maximumLODLevel = i1187[31]
  i1186.streamingMipmapsAddAllCameras = !!i1187[32]
  i1186.streamingMipmapsMaxLevelReduction = i1187[33]
  i1186.streamingMipmapsRenderersPerFrame = i1187[34]
  i1186.resolutionScalingFixedDPIFactor = i1187[35]
  i1186.streamingMipmapsMaxFileIORequests = i1187[36]
  i1186.currentQualityLevel = i1187[37]
  return i1186
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i1194 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i1195 = data
  i1194.xPlacement = i1195[0]
  i1194.yPlacement = i1195[1]
  i1194.xAdvance = i1195[2]
  i1194.yAdvance = i1195[3]
  return i1194
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"color":0,"sprite":4,"flipX":6,"flipY":7,"drawMode":8,"size":9,"tileMode":11,"adaptiveModeThreshold":12,"maskInteraction":13,"spriteSortPoint":14,"enabled":15,"sharedMaterial":16,"sharedMaterials":18,"receiveShadows":19,"shadowCastingMode":20,"sortingLayerID":21,"sortingOrder":22,"lightmapIndex":23,"lightmapSceneIndex":24,"lightmapScaleOffset":25,"lightProbeUsage":29,"reflectionProbeUsage":30},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D":{"usedByComposite":0,"autoTiling":1,"size":2,"edgeRadius":4,"enabled":5,"isTrigger":6,"usedByEffector":7,"density":8,"offset":9,"material":11},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.Animation":{"playAutomatically":0,"clip":1,"clips":3,"wrapMode":4,"enabled":5},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"mesh":0,"meshCount":2,"activeVertexStreamsCount":3,"alignment":4,"renderMode":5,"sortMode":6,"lengthScale":7,"velocityScale":8,"cameraVelocityScale":9,"normalDirection":10,"sortingFudge":11,"minParticleSize":12,"maxParticleSize":13,"pivot":14,"trailMaterial":17,"applyActiveColorSpace":19,"enabled":20,"sharedMaterial":21,"sharedMaterials":23,"receiveShadows":24,"shadowCastingMode":25,"sortingLayerID":26,"sortingOrder":27,"lightmapIndex":28,"lightmapSceneIndex":29,"lightmapScaleOffset":30,"lightProbeUsage":34,"reflectionProbeUsage":35},"Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D":{"bodyType":0,"material":1,"simulated":3,"useAutoMass":4,"mass":5,"drag":6,"angularDrag":7,"gravityScale":8,"collisionDetectionMode":9,"sleepMode":10,"constraints":11},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"referenceAmbientProbe":36,"useReferenceAmbientProbe":37,"customReflection":38,"defaultReflection":40,"defaultReflectionMode":42,"defaultReflectionResolution":43,"sunLightObjectId":44,"pixelLightCount":45,"defaultReflectionHDR":46,"hasLightDataAsset":47,"hasManualGenerate":48},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"lightmapEncodingQuality":11,"desiredColorSpace":12,"allTags":13},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"51":[52],"53":[52],"54":[52],"55":[52],"56":[52],"57":[52],"58":[59],"60":[32],"61":[62],"63":[62],"64":[62],"65":[62],"66":[62],"67":[62],"68":[62],"69":[42],"70":[42],"71":[42],"72":[42],"73":[42],"74":[42],"75":[42],"76":[42],"77":[42],"78":[42],"79":[42],"80":[42],"81":[42],"82":[32],"83":[84],"85":[86],"87":[86],"10":[9],"88":[89],"90":[3],"91":[89],"92":[9],"93":[9],"13":[10],"15":[14,9],"30":[9],"12":[10],"94":[9],"95":[9],"96":[9],"97":[9],"98":[9],"99":[9],"100":[9],"26":[9],"101":[9],"21":[14,9],"102":[9],"103":[9],"104":[9],"105":[9],"25":[14,9],"106":[9],"107":[43],"108":[43],"44":[43],"109":[43],"34":[32],"110":[32],"111":[112],"113":[32],"114":[9],"115":[84,9],"22":[9,14],"116":[9],"117":[14,9],"118":[84],"119":[14,9],"120":[9],"121":[89]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Transform","UnityEngine.SpriteRenderer","UnityEngine.Sprite","UnityEngine.Material","UnityEngine.BoxCollider2D","UnityEngine.MonoBehaviour","Food","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.Animation","UnityEngine.AnimationClip","UnityEngine.UI.Outline","UnityEngine.UI.Button","EndCardController","UnityEngine.UI.RawImage","TMPro.TextMeshProUGUI","TMPro.TMP_FontAsset","UnityEngine.Font","UnityEngine.UI.Text","UnityEngine.UI.Mask","UnityEngine.Animator","UnityEditor.Animations.AnimatorController","EndCardSetScale","UnityEngine.UI.AspectRatioFitter","UnityEngine.CanvasGroup","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.Physics2DRaycaster","GameManager","GrillPlacement","UnityEngine.GameObject","UnityEngine.AudioSource","UnityEngine.AudioClip","UnityEngine.ParticleSystem","UnityEngine.ParticleSystemRenderer","UnityEngine.Rigidbody2D","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","PlayableSettings","DG.Tweening.Core.DOTweenSettings","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.ConstantForce","UnityEngine.Rigidbody","UnityEngine.Joint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.FixedJoint","UnityEngine.CharacterJoint","UnityEngine.ConfigurableJoint","UnityEngine.CompositeCollider2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","UnityEngine.U2D.Animation.SpriteSkin","Unity.VisualScripting.ScriptMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Slider","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.PhysicsRaycaster","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","UnityEngine.U2D.PixelPerfectCamera","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.StateMachine"]

Deserializers.unityVersion = "2022.3.62f3";

Deserializers.productName = "Grill";

Deserializers.lunaInitializationTime = "04/09/2026 11:08:05";

Deserializers.lunaDaysRunning = "0.0";

Deserializers.lunaVersion = "7.1.0";

Deserializers.lunaSHA = "cf93782349542fe0b84ad13951a26809f8419628";

Deserializers.creativeName = "GRV_Playable_MixedFood";

Deserializers.lunaAppID = "20690";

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1703";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4491";

Deserializers.runtimeAnalysisExcludedModules = "physics3d";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isReferenceAmbientProbeBaked = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "Android";

Deserializers.applicationIdentifier = "com.DefaultCompany.Grill";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = true;

Deserializers.buildID = "bebd622a-6ffd-4019-8831-1422d4241b02";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEditor","Recorder","RecorderWindow","RuntimeInit"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

