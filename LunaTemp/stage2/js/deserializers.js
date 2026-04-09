var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i1794 = root || request.c( 'UnityEngine.JointSpring' )
  var i1795 = data
  i1794.spring = i1795[0]
  i1794.damper = i1795[1]
  i1794.targetPosition = i1795[2]
  return i1794
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i1796 = root || request.c( 'UnityEngine.JointMotor' )
  var i1797 = data
  i1796.m_TargetVelocity = i1797[0]
  i1796.m_Force = i1797[1]
  i1796.m_FreeSpin = i1797[2]
  return i1796
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i1798 = root || request.c( 'UnityEngine.JointLimits' )
  var i1799 = data
  i1798.m_Min = i1799[0]
  i1798.m_Max = i1799[1]
  i1798.m_Bounciness = i1799[2]
  i1798.m_BounceMinVelocity = i1799[3]
  i1798.m_ContactDistance = i1799[4]
  i1798.minBounce = i1799[5]
  i1798.maxBounce = i1799[6]
  return i1798
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i1800 = root || request.c( 'UnityEngine.JointDrive' )
  var i1801 = data
  i1800.m_PositionSpring = i1801[0]
  i1800.m_PositionDamper = i1801[1]
  i1800.m_MaximumForce = i1801[2]
  i1800.m_UseAcceleration = i1801[3]
  return i1800
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i1802 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i1803 = data
  i1802.m_Spring = i1803[0]
  i1802.m_Damper = i1803[1]
  return i1802
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i1804 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i1805 = data
  i1804.m_Limit = i1805[0]
  i1804.m_Bounciness = i1805[1]
  i1804.m_ContactDistance = i1805[2]
  return i1804
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i1806 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i1807 = data
  i1806.m_ExtremumSlip = i1807[0]
  i1806.m_ExtremumValue = i1807[1]
  i1806.m_AsymptoteSlip = i1807[2]
  i1806.m_AsymptoteValue = i1807[3]
  i1806.m_Stiffness = i1807[4]
  return i1806
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i1808 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i1809 = data
  i1808.m_LowerAngle = i1809[0]
  i1808.m_UpperAngle = i1809[1]
  return i1808
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i1810 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i1811 = data
  i1810.m_MotorSpeed = i1811[0]
  i1810.m_MaximumMotorTorque = i1811[1]
  return i1810
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i1812 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i1813 = data
  i1812.m_DampingRatio = i1813[0]
  i1812.m_Frequency = i1813[1]
  i1812.m_Angle = i1813[2]
  return i1812
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i1814 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i1815 = data
  i1814.m_LowerTranslation = i1815[0]
  i1814.m_UpperTranslation = i1815[1]
  return i1814
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i1816 = root || new pc.UnityMaterial()
  var i1817 = data
  i1816.name = i1817[0]
  request.r(i1817[1], i1817[2], 0, i1816, 'shader')
  i1816.renderQueue = i1817[3]
  i1816.enableInstancing = !!i1817[4]
  var i1819 = i1817[5]
  var i1818 = []
  for(var i = 0; i < i1819.length; i += 1) {
    i1818.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i1819[i + 0]) );
  }
  i1816.floatParameters = i1818
  var i1821 = i1817[6]
  var i1820 = []
  for(var i = 0; i < i1821.length; i += 1) {
    i1820.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i1821[i + 0]) );
  }
  i1816.colorParameters = i1820
  var i1823 = i1817[7]
  var i1822 = []
  for(var i = 0; i < i1823.length; i += 1) {
    i1822.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i1823[i + 0]) );
  }
  i1816.vectorParameters = i1822
  var i1825 = i1817[8]
  var i1824 = []
  for(var i = 0; i < i1825.length; i += 1) {
    i1824.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i1825[i + 0]) );
  }
  i1816.textureParameters = i1824
  var i1827 = i1817[9]
  var i1826 = []
  for(var i = 0; i < i1827.length; i += 1) {
    i1826.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i1827[i + 0]) );
  }
  i1816.materialFlags = i1826
  return i1816
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i1830 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i1831 = data
  i1830.name = i1831[0]
  i1830.value = i1831[1]
  return i1830
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i1834 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i1835 = data
  i1834.name = i1835[0]
  i1834.value = new pc.Color(i1835[1], i1835[2], i1835[3], i1835[4])
  return i1834
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i1838 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i1839 = data
  i1838.name = i1839[0]
  i1838.value = new pc.Vec4( i1839[1], i1839[2], i1839[3], i1839[4] )
  return i1838
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i1842 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i1843 = data
  i1842.name = i1843[0]
  request.r(i1843[1], i1843[2], 0, i1842, 'value')
  return i1842
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i1846 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i1847 = data
  i1846.name = i1847[0]
  i1846.enabled = !!i1847[1]
  return i1846
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i1848 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i1849 = data
  i1848.name = i1849[0]
  i1848.width = i1849[1]
  i1848.height = i1849[2]
  i1848.mipmapCount = i1849[3]
  i1848.anisoLevel = i1849[4]
  i1848.filterMode = i1849[5]
  i1848.hdr = !!i1849[6]
  i1848.format = i1849[7]
  i1848.wrapMode = i1849[8]
  i1848.alphaIsTransparency = !!i1849[9]
  i1848.alphaSource = i1849[10]
  i1848.graphicsFormat = i1849[11]
  i1848.sRGBTexture = !!i1849[12]
  i1848.desiredColorSpace = i1849[13]
  i1848.wrapU = i1849[14]
  i1848.wrapV = i1849[15]
  return i1848
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i1850 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i1851 = data
  i1850.position = new pc.Vec3( i1851[0], i1851[1], i1851[2] )
  i1850.scale = new pc.Vec3( i1851[3], i1851[4], i1851[5] )
  i1850.rotation = new pc.Quat(i1851[6], i1851[7], i1851[8], i1851[9])
  return i1850
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i1852 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i1853 = data
  i1852.color = new pc.Color(i1853[0], i1853[1], i1853[2], i1853[3])
  request.r(i1853[4], i1853[5], 0, i1852, 'sprite')
  i1852.flipX = !!i1853[6]
  i1852.flipY = !!i1853[7]
  i1852.drawMode = i1853[8]
  i1852.size = new pc.Vec2( i1853[9], i1853[10] )
  i1852.tileMode = i1853[11]
  i1852.adaptiveModeThreshold = i1853[12]
  i1852.maskInteraction = i1853[13]
  i1852.spriteSortPoint = i1853[14]
  i1852.enabled = !!i1853[15]
  request.r(i1853[16], i1853[17], 0, i1852, 'sharedMaterial')
  var i1855 = i1853[18]
  var i1854 = []
  for(var i = 0; i < i1855.length; i += 2) {
  request.r(i1855[i + 0], i1855[i + 1], 2, i1854, '')
  }
  i1852.sharedMaterials = i1854
  i1852.receiveShadows = !!i1853[19]
  i1852.shadowCastingMode = i1853[20]
  i1852.sortingLayerID = i1853[21]
  i1852.sortingOrder = i1853[22]
  i1852.lightmapIndex = i1853[23]
  i1852.lightmapSceneIndex = i1853[24]
  i1852.lightmapScaleOffset = new pc.Vec4( i1853[25], i1853[26], i1853[27], i1853[28] )
  i1852.lightProbeUsage = i1853[29]
  i1852.reflectionProbeUsage = i1853[30]
  return i1852
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D"] = function (request, data, root) {
  var i1858 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D' )
  var i1859 = data
  i1858.usedByComposite = !!i1859[0]
  i1858.autoTiling = !!i1859[1]
  i1858.size = new pc.Vec2( i1859[2], i1859[3] )
  i1858.edgeRadius = i1859[4]
  i1858.enabled = !!i1859[5]
  i1858.isTrigger = !!i1859[6]
  i1858.usedByEffector = !!i1859[7]
  i1858.density = i1859[8]
  i1858.offset = new pc.Vec2( i1859[9], i1859[10] )
  request.r(i1859[11], i1859[12], 0, i1858, 'material')
  return i1858
}

Deserializers["Food"] = function (request, data, root) {
  var i1860 = root || request.c( 'Food' )
  var i1861 = data
  request.r(i1861[0], i1861[1], 0, i1860, 'MySprite')
  return i1860
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i1862 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i1863 = data
  i1862.name = i1863[0]
  i1862.tagId = i1863[1]
  i1862.enabled = !!i1863[2]
  i1862.isStatic = !!i1863[3]
  i1862.layer = i1863[4]
  return i1862
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i1864 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i1865 = data
  i1864.pivot = new pc.Vec2( i1865[0], i1865[1] )
  i1864.anchorMin = new pc.Vec2( i1865[2], i1865[3] )
  i1864.anchorMax = new pc.Vec2( i1865[4], i1865[5] )
  i1864.sizeDelta = new pc.Vec2( i1865[6], i1865[7] )
  i1864.anchoredPosition3D = new pc.Vec3( i1865[8], i1865[9], i1865[10] )
  i1864.rotation = new pc.Quat(i1865[11], i1865[12], i1865[13], i1865[14])
  i1864.scale = new pc.Vec3( i1865[15], i1865[16], i1865[17] )
  return i1864
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i1866 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i1867 = data
  i1866.planeDistance = i1867[0]
  i1866.referencePixelsPerUnit = i1867[1]
  i1866.isFallbackOverlay = !!i1867[2]
  i1866.renderMode = i1867[3]
  i1866.renderOrder = i1867[4]
  i1866.sortingLayerName = i1867[5]
  i1866.sortingOrder = i1867[6]
  i1866.scaleFactor = i1867[7]
  request.r(i1867[8], i1867[9], 0, i1866, 'worldCamera')
  i1866.overrideSorting = !!i1867[10]
  i1866.pixelPerfect = !!i1867[11]
  i1866.targetDisplay = i1867[12]
  i1866.overridePixelPerfect = !!i1867[13]
  i1866.enabled = !!i1867[14]
  return i1866
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i1868 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i1869 = data
  i1868.m_UiScaleMode = i1869[0]
  i1868.m_ReferencePixelsPerUnit = i1869[1]
  i1868.m_ScaleFactor = i1869[2]
  i1868.m_ReferenceResolution = new pc.Vec2( i1869[3], i1869[4] )
  i1868.m_ScreenMatchMode = i1869[5]
  i1868.m_MatchWidthOrHeight = i1869[6]
  i1868.m_PhysicalUnit = i1869[7]
  i1868.m_FallbackScreenDPI = i1869[8]
  i1868.m_DefaultSpriteDPI = i1869[9]
  i1868.m_DynamicPixelsPerUnit = i1869[10]
  i1868.m_PresetInfoIsWorld = !!i1869[11]
  return i1868
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i1870 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i1871 = data
  i1870.m_IgnoreReversedGraphics = !!i1871[0]
  i1870.m_BlockingObjects = i1871[1]
  i1870.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i1871[2] )
  return i1870
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i1872 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i1873 = data
  i1872.cullTransparentMesh = !!i1873[0]
  return i1872
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i1874 = root || request.c( 'UnityEngine.UI.Image' )
  var i1875 = data
  request.r(i1875[0], i1875[1], 0, i1874, 'm_Sprite')
  i1874.m_Type = i1875[2]
  i1874.m_PreserveAspect = !!i1875[3]
  i1874.m_FillCenter = !!i1875[4]
  i1874.m_FillMethod = i1875[5]
  i1874.m_FillAmount = i1875[6]
  i1874.m_FillClockwise = !!i1875[7]
  i1874.m_FillOrigin = i1875[8]
  i1874.m_UseSpriteMesh = !!i1875[9]
  i1874.m_PixelsPerUnitMultiplier = i1875[10]
  request.r(i1875[11], i1875[12], 0, i1874, 'm_Material')
  i1874.m_Maskable = !!i1875[13]
  i1874.m_Color = new pc.Color(i1875[14], i1875[15], i1875[16], i1875[17])
  i1874.m_RaycastTarget = !!i1875[18]
  i1874.m_RaycastPadding = new pc.Vec4( i1875[19], i1875[20], i1875[21], i1875[22] )
  return i1874
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animation"] = function (request, data, root) {
  var i1876 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animation' )
  var i1877 = data
  i1876.playAutomatically = !!i1877[0]
  request.r(i1877[1], i1877[2], 0, i1876, 'clip')
  var i1879 = i1877[3]
  var i1878 = []
  for(var i = 0; i < i1879.length; i += 2) {
  request.r(i1879[i + 0], i1879[i + 1], 2, i1878, '')
  }
  i1876.clips = i1878
  i1876.wrapMode = i1877[4]
  i1876.enabled = !!i1877[5]
  return i1876
}

Deserializers["UnityEngine.UI.Outline"] = function (request, data, root) {
  var i1882 = root || request.c( 'UnityEngine.UI.Outline' )
  var i1883 = data
  i1882.m_EffectColor = new pc.Color(i1883[0], i1883[1], i1883[2], i1883[3])
  i1882.m_EffectDistance = new pc.Vec2( i1883[4], i1883[5] )
  i1882.m_UseGraphicAlpha = !!i1883[6]
  return i1882
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i1884 = root || request.c( 'UnityEngine.UI.Button' )
  var i1885 = data
  i1884.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i1885[0], i1884.m_OnClick)
  i1884.m_Navigation = request.d('UnityEngine.UI.Navigation', i1885[1], i1884.m_Navigation)
  i1884.m_Transition = i1885[2]
  i1884.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1885[3], i1884.m_Colors)
  i1884.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1885[4], i1884.m_SpriteState)
  i1884.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1885[5], i1884.m_AnimationTriggers)
  i1884.m_Interactable = !!i1885[6]
  request.r(i1885[7], i1885[8], 0, i1884, 'm_TargetGraphic')
  return i1884
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i1886 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i1887 = data
  i1886.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1887[0], i1886.m_PersistentCalls)
  return i1886
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i1888 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i1889 = data
  var i1891 = i1889[0]
  var i1890 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i1891.length; i += 1) {
    i1890.add(request.d('UnityEngine.Events.PersistentCall', i1891[i + 0]));
  }
  i1888.m_Calls = i1890
  return i1888
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i1894 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i1895 = data
  request.r(i1895[0], i1895[1], 0, i1894, 'm_Target')
  i1894.m_TargetAssemblyTypeName = i1895[2]
  i1894.m_MethodName = i1895[3]
  i1894.m_Mode = i1895[4]
  i1894.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i1895[5], i1894.m_Arguments)
  i1894.m_CallState = i1895[6]
  return i1894
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1896 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1897 = data
  request.r(i1897[0], i1897[1], 0, i1896, 'm_ObjectArgument')
  i1896.m_ObjectArgumentAssemblyTypeName = i1897[2]
  i1896.m_IntArgument = i1897[3]
  i1896.m_FloatArgument = i1897[4]
  i1896.m_StringArgument = i1897[5]
  i1896.m_BoolArgument = !!i1897[6]
  return i1896
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i1898 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i1899 = data
  i1898.m_Mode = i1899[0]
  i1898.m_WrapAround = !!i1899[1]
  request.r(i1899[2], i1899[3], 0, i1898, 'm_SelectOnUp')
  request.r(i1899[4], i1899[5], 0, i1898, 'm_SelectOnDown')
  request.r(i1899[6], i1899[7], 0, i1898, 'm_SelectOnLeft')
  request.r(i1899[8], i1899[9], 0, i1898, 'm_SelectOnRight')
  return i1898
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i1900 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i1901 = data
  i1900.m_NormalColor = new pc.Color(i1901[0], i1901[1], i1901[2], i1901[3])
  i1900.m_HighlightedColor = new pc.Color(i1901[4], i1901[5], i1901[6], i1901[7])
  i1900.m_PressedColor = new pc.Color(i1901[8], i1901[9], i1901[10], i1901[11])
  i1900.m_SelectedColor = new pc.Color(i1901[12], i1901[13], i1901[14], i1901[15])
  i1900.m_DisabledColor = new pc.Color(i1901[16], i1901[17], i1901[18], i1901[19])
  i1900.m_ColorMultiplier = i1901[20]
  i1900.m_FadeDuration = i1901[21]
  return i1900
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i1902 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i1903 = data
  request.r(i1903[0], i1903[1], 0, i1902, 'm_HighlightedSprite')
  request.r(i1903[2], i1903[3], 0, i1902, 'm_PressedSprite')
  request.r(i1903[4], i1903[5], 0, i1902, 'm_SelectedSprite')
  request.r(i1903[6], i1903[7], 0, i1902, 'm_DisabledSprite')
  return i1902
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i1904 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i1905 = data
  i1904.m_NormalTrigger = i1905[0]
  i1904.m_HighlightedTrigger = i1905[1]
  i1904.m_PressedTrigger = i1905[2]
  i1904.m_SelectedTrigger = i1905[3]
  i1904.m_DisabledTrigger = i1905[4]
  return i1904
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i1906 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i1907 = data
  i1906.m_hasFontAssetChanged = !!i1907[0]
  request.r(i1907[1], i1907[2], 0, i1906, 'm_baseMaterial')
  i1906.m_maskOffset = new pc.Vec4( i1907[3], i1907[4], i1907[5], i1907[6] )
  i1906.m_text = i1907[7]
  i1906.m_isRightToLeft = !!i1907[8]
  request.r(i1907[9], i1907[10], 0, i1906, 'm_fontAsset')
  request.r(i1907[11], i1907[12], 0, i1906, 'm_sharedMaterial')
  var i1909 = i1907[13]
  var i1908 = []
  for(var i = 0; i < i1909.length; i += 2) {
  request.r(i1909[i + 0], i1909[i + 1], 2, i1908, '')
  }
  i1906.m_fontSharedMaterials = i1908
  request.r(i1907[14], i1907[15], 0, i1906, 'm_fontMaterial')
  var i1911 = i1907[16]
  var i1910 = []
  for(var i = 0; i < i1911.length; i += 2) {
  request.r(i1911[i + 0], i1911[i + 1], 2, i1910, '')
  }
  i1906.m_fontMaterials = i1910
  i1906.m_fontColor32 = UnityEngine.Color32.ConstructColor(i1907[17], i1907[18], i1907[19], i1907[20])
  i1906.m_fontColor = new pc.Color(i1907[21], i1907[22], i1907[23], i1907[24])
  i1906.m_enableVertexGradient = !!i1907[25]
  i1906.m_colorMode = i1907[26]
  i1906.m_fontColorGradient = request.d('TMPro.VertexGradient', i1907[27], i1906.m_fontColorGradient)
  request.r(i1907[28], i1907[29], 0, i1906, 'm_fontColorGradientPreset')
  request.r(i1907[30], i1907[31], 0, i1906, 'm_spriteAsset')
  i1906.m_tintAllSprites = !!i1907[32]
  request.r(i1907[33], i1907[34], 0, i1906, 'm_StyleSheet')
  i1906.m_TextStyleHashCode = i1907[35]
  i1906.m_overrideHtmlColors = !!i1907[36]
  i1906.m_faceColor = UnityEngine.Color32.ConstructColor(i1907[37], i1907[38], i1907[39], i1907[40])
  i1906.m_fontSize = i1907[41]
  i1906.m_fontSizeBase = i1907[42]
  i1906.m_fontWeight = i1907[43]
  i1906.m_enableAutoSizing = !!i1907[44]
  i1906.m_fontSizeMin = i1907[45]
  i1906.m_fontSizeMax = i1907[46]
  i1906.m_fontStyle = i1907[47]
  i1906.m_HorizontalAlignment = i1907[48]
  i1906.m_VerticalAlignment = i1907[49]
  i1906.m_textAlignment = i1907[50]
  i1906.m_characterSpacing = i1907[51]
  i1906.m_wordSpacing = i1907[52]
  i1906.m_lineSpacing = i1907[53]
  i1906.m_lineSpacingMax = i1907[54]
  i1906.m_paragraphSpacing = i1907[55]
  i1906.m_charWidthMaxAdj = i1907[56]
  i1906.m_enableWordWrapping = !!i1907[57]
  i1906.m_wordWrappingRatios = i1907[58]
  i1906.m_overflowMode = i1907[59]
  request.r(i1907[60], i1907[61], 0, i1906, 'm_linkedTextComponent')
  request.r(i1907[62], i1907[63], 0, i1906, 'parentLinkedComponent')
  i1906.m_enableKerning = !!i1907[64]
  i1906.m_enableExtraPadding = !!i1907[65]
  i1906.checkPaddingRequired = !!i1907[66]
  i1906.m_isRichText = !!i1907[67]
  i1906.m_parseCtrlCharacters = !!i1907[68]
  i1906.m_isOrthographic = !!i1907[69]
  i1906.m_isCullingEnabled = !!i1907[70]
  i1906.m_horizontalMapping = i1907[71]
  i1906.m_verticalMapping = i1907[72]
  i1906.m_uvLineOffset = i1907[73]
  i1906.m_geometrySortingOrder = i1907[74]
  i1906.m_IsTextObjectScaleStatic = !!i1907[75]
  i1906.m_VertexBufferAutoSizeReduction = !!i1907[76]
  i1906.m_useMaxVisibleDescender = !!i1907[77]
  i1906.m_pageToDisplay = i1907[78]
  i1906.m_margin = new pc.Vec4( i1907[79], i1907[80], i1907[81], i1907[82] )
  i1906.m_isUsingLegacyAnimationComponent = !!i1907[83]
  i1906.m_isVolumetricText = !!i1907[84]
  request.r(i1907[85], i1907[86], 0, i1906, 'm_Material')
  i1906.m_Maskable = !!i1907[87]
  i1906.m_Color = new pc.Color(i1907[88], i1907[89], i1907[90], i1907[91])
  i1906.m_RaycastTarget = !!i1907[92]
  i1906.m_RaycastPadding = new pc.Vec4( i1907[93], i1907[94], i1907[95], i1907[96] )
  return i1906
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i1912 = root || request.c( 'TMPro.VertexGradient' )
  var i1913 = data
  i1912.topLeft = new pc.Color(i1913[0], i1913[1], i1913[2], i1913[3])
  i1912.topRight = new pc.Color(i1913[4], i1913[5], i1913[6], i1913[7])
  i1912.bottomLeft = new pc.Color(i1913[8], i1913[9], i1913[10], i1913[11])
  i1912.bottomRight = new pc.Color(i1913[12], i1913[13], i1913[14], i1913[15])
  return i1912
}

Deserializers["EndCardController"] = function (request, data, root) {
  var i1914 = root || request.c( 'EndCardController' )
  var i1915 = data
  i1914.alwaysShowEndcardTESTING = !!i1915[0]
  i1914.useBG = !!i1915[1]
  i1914.useOverlay = !!i1915[2]
  i1914.EndCardOpenedEvent = request.d('UnityEngine.Events.UnityEvent', i1915[3], i1914.EndCardOpenedEvent)
  i1914._backgroundColor = new pc.Color(i1915[4], i1915[5], i1915[6], i1915[7])
  request.r(i1915[8], i1915[9], 0, i1914, '_backgroundTexture')
  request.r(i1915[10], i1915[11], 0, i1914, '_iconTexture')
  i1914._iconColor = new pc.Color(i1915[12], i1915[13], i1915[14], i1915[15])
  request.r(i1915[16], i1915[17], 0, i1914, '_buttonTexture')
  i1914._buttonColor = new pc.Color(i1915[18], i1915[19], i1915[20], i1915[21])
  i1914._endCardDescriptionText = i1915[22]
  i1914._endCardDescriptionTextSecondry = i1915[23]
  i1914._CTAButtonText = i1915[24]
  i1914._useBestFitOnCTA = !!i1915[25]
  i1914._CTAFontColor = new pc.Color(i1915[26], i1915[27], i1915[28], i1915[29])
  i1914._descriptionFontColor = new pc.Color(i1915[30], i1915[31], i1915[32], i1915[33])
  i1914._descriptionFontColorSecondry = new pc.Color(i1915[34], i1915[35], i1915[36], i1915[37])
  request.r(i1915[38], i1915[39], 0, i1914, '_CTAFont')
  request.r(i1915[40], i1915[41], 0, i1914, '_descriptionFont')
  request.r(i1915[42], i1915[43], 0, i1914, '_descriptionFontSecondry')
  i1914._CTAFontSize = i1915[44]
  i1914._descriptionFontSize = i1915[45]
  i1914._descriptionFontSizeSecondry = i1915[46]
  i1914._centerDescriptionX = !!i1915[47]
  i1914._centerDescriptionY = !!i1915[48]
  i1914._centerDescriptionXSecondry = !!i1915[49]
  i1914._centerDescriptionYSecondry = !!i1915[50]
  i1914._centerButtonX = !!i1915[51]
  i1914._centerButtonY = !!i1915[52]
  i1914._descriptionPositionX = i1915[53]
  i1914._descriptionPositionY = i1915[54]
  i1914._descriptionPositionXSecondry = i1915[55]
  i1914._descriptionPositionYSecondry = i1915[56]
  i1914._buttonPositionX = i1915[57]
  i1914._buttonPositionY = i1915[58]
  i1914._CTAFontSizeLandscape = i1915[59]
  i1914._descriptionFontSizeLandscape = i1915[60]
  i1914._descriptionFontSizeLandscapeSecondry = i1915[61]
  i1914._centerDescriptionXLandscape = !!i1915[62]
  i1914._centerDescriptionYLandscape = !!i1915[63]
  i1914._centerDescriptionXLandscapeSecondry = !!i1915[64]
  i1914._centerDescriptionYLandscapeSecondry = !!i1915[65]
  i1914._centerButtonXLandscape = !!i1915[66]
  i1914._centerButtonYLandscape = !!i1915[67]
  i1914._descriptionPositionXLandscape = i1915[68]
  i1914._descriptionPositionYLandscape = i1915[69]
  i1914._descriptionPositionXLandscapeSecondry = i1915[70]
  i1914._descriptionPositionYLandscapeSecondry = i1915[71]
  i1914._buttonPositionXLandscape = i1915[72]
  i1914._buttonPositionYLandscape = i1915[73]
  i1914._centerIconX = !!i1915[74]
  i1914._centerIconY = !!i1915[75]
  i1914._iconPositionX = i1915[76]
  i1914._iconPositionY = i1915[77]
  i1914._iconSize = i1915[78]
  i1914._roundEdgesOnIcon = !!i1915[79]
  i1914._centerIconXLandscape = !!i1915[80]
  i1914._centerIconYLandscape = !!i1915[81]
  i1914._iconPositionXLandscape = i1915[82]
  i1914._iconPositionYLandscape = i1915[83]
  i1914._iconSizeLandscape = i1915[84]
  i1914._roundEdgesOnIconLandscape = !!i1915[85]
  i1914._endCardClickableOptions = i1915[86]
  i1914._buttonAnimationType = i1915[87]
  i1914._endCardPortraitAnimationType = i1915[88]
  i1914._endCardLandscapeAnimationType = i1915[89]
  i1914.openStoreAtEndCardOpen = !!i1915[90]
  request.r(i1915[91], i1915[92], 0, i1914, '_backgroundImage')
  request.r(i1915[93], i1915[94], 0, i1914, '_CTAButton')
  request.r(i1915[95], i1915[96], 0, i1914, '_ScreenCTAButton')
  request.r(i1915[97], i1915[98], 0, i1914, '_CTAButtonTextText')
  request.r(i1915[99], i1915[100], 0, i1914, '_EndCardDescriptionTextText')
  request.r(i1915[101], i1915[102], 0, i1914, '_EndCardDescriptionTextTextSecondry')
  request.r(i1915[103], i1915[104], 0, i1914, '_maskIcon')
  request.r(i1915[105], i1915[106], 0, i1914, '_iconRect')
  request.r(i1915[107], i1915[108], 0, i1914, '_iconRectMask')
  request.r(i1915[109], i1915[110], 0, i1914, '_descriptionRect')
  request.r(i1915[111], i1915[112], 0, i1914, '_descriptionRectSecondry')
  request.r(i1915[113], i1915[114], 0, i1914, '_buttonRect')
  request.r(i1915[115], i1915[116], 0, i1914, '_CTAButtonAnimator')
  request.r(i1915[117], i1915[118], 0, i1914, '_endCardAnimator')
  request.r(i1915[119], i1915[120], 0, i1914, '_iconImage')
  request.r(i1915[121], i1915[122], 0, i1914, '_CTAButtonImage')
  return i1914
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i1916 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i1917 = data
  i1916.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1917[0], i1916.m_PersistentCalls)
  return i1916
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i1918 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i1919 = data
  request.r(i1919[0], i1919[1], 0, i1918, 'animatorController')
  request.r(i1919[2], i1919[3], 0, i1918, 'avatar')
  i1918.updateMode = i1919[4]
  i1918.hasTransformHierarchy = !!i1919[5]
  i1918.applyRootMotion = !!i1919[6]
  var i1921 = i1919[7]
  var i1920 = []
  for(var i = 0; i < i1921.length; i += 2) {
  request.r(i1921[i + 0], i1921[i + 1], 2, i1920, '')
  }
  i1918.humanBones = i1920
  i1918.enabled = !!i1919[8]
  return i1918
}

Deserializers["EndCardSetScale"] = function (request, data, root) {
  var i1924 = root || request.c( 'EndCardSetScale' )
  var i1925 = data
  return i1924
}

Deserializers["UnityEngine.UI.AspectRatioFitter"] = function (request, data, root) {
  var i1926 = root || request.c( 'UnityEngine.UI.AspectRatioFitter' )
  var i1927 = data
  i1926.m_AspectMode = i1927[0]
  i1926.m_AspectRatio = i1927[1]
  return i1926
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i1928 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i1929 = data
  request.r(i1929[0], i1929[1], 0, i1928, 'm_Texture')
  i1928.m_UVRect = UnityEngine.Rect.MinMaxRect(i1929[2], i1929[3], i1929[4], i1929[5])
  request.r(i1929[6], i1929[7], 0, i1928, 'm_Material')
  i1928.m_Maskable = !!i1929[8]
  i1928.m_Color = new pc.Color(i1929[9], i1929[10], i1929[11], i1929[12])
  i1928.m_RaycastTarget = !!i1929[13]
  i1928.m_RaycastPadding = new pc.Vec4( i1929[14], i1929[15], i1929[16], i1929[17] )
  return i1928
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i1930 = root || request.c( 'UnityEngine.UI.Mask' )
  var i1931 = data
  i1930.m_ShowMaskGraphic = !!i1931[0]
  return i1930
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i1932 = root || request.c( 'UnityEngine.UI.Text' )
  var i1933 = data
  i1932.m_FontData = request.d('UnityEngine.UI.FontData', i1933[0], i1932.m_FontData)
  i1932.m_Text = i1933[1]
  request.r(i1933[2], i1933[3], 0, i1932, 'm_Material')
  i1932.m_Maskable = !!i1933[4]
  i1932.m_Color = new pc.Color(i1933[5], i1933[6], i1933[7], i1933[8])
  i1932.m_RaycastTarget = !!i1933[9]
  i1932.m_RaycastPadding = new pc.Vec4( i1933[10], i1933[11], i1933[12], i1933[13] )
  return i1932
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i1934 = root || request.c( 'UnityEngine.UI.FontData' )
  var i1935 = data
  request.r(i1935[0], i1935[1], 0, i1934, 'm_Font')
  i1934.m_FontSize = i1935[2]
  i1934.m_FontStyle = i1935[3]
  i1934.m_BestFit = !!i1935[4]
  i1934.m_MinSize = i1935[5]
  i1934.m_MaxSize = i1935[6]
  i1934.m_Alignment = i1935[7]
  i1934.m_AlignByGeometry = !!i1935[8]
  i1934.m_RichText = !!i1935[9]
  i1934.m_HorizontalOverflow = i1935[10]
  i1934.m_VerticalOverflow = i1935[11]
  i1934.m_LineSpacing = i1935[12]
  return i1934
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i1936 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i1937 = data
  i1936.m_Alpha = i1937[0]
  i1936.m_Interactable = !!i1937[1]
  i1936.m_BlocksRaycasts = !!i1937[2]
  i1936.m_IgnoreParentGroups = !!i1937[3]
  i1936.enabled = !!i1937[4]
  return i1936
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i1938 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i1939 = data
  i1938.name = i1939[0]
  i1938.index = i1939[1]
  i1938.startup = !!i1939[2]
  return i1938
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1940 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1941 = data
  i1940.aspect = i1941[0]
  i1940.orthographic = !!i1941[1]
  i1940.orthographicSize = i1941[2]
  i1940.backgroundColor = new pc.Color(i1941[3], i1941[4], i1941[5], i1941[6])
  i1940.nearClipPlane = i1941[7]
  i1940.farClipPlane = i1941[8]
  i1940.fieldOfView = i1941[9]
  i1940.depth = i1941[10]
  i1940.clearFlags = i1941[11]
  i1940.cullingMask = i1941[12]
  i1940.rect = i1941[13]
  request.r(i1941[14], i1941[15], 0, i1940, 'targetTexture')
  i1940.usePhysicalProperties = !!i1941[16]
  i1940.focalLength = i1941[17]
  i1940.sensorSize = new pc.Vec2( i1941[18], i1941[19] )
  i1940.lensShift = new pc.Vec2( i1941[20], i1941[21] )
  i1940.gateFit = i1941[22]
  i1940.commandBufferCount = i1941[23]
  i1940.cameraType = i1941[24]
  i1940.enabled = !!i1941[25]
  return i1940
}

Deserializers["UnityEngine.EventSystems.Physics2DRaycaster"] = function (request, data, root) {
  var i1942 = root || request.c( 'UnityEngine.EventSystems.Physics2DRaycaster' )
  var i1943 = data
  i1942.m_EventMask = UnityEngine.LayerMask.FromIntegerValue( i1943[0] )
  i1942.m_MaxRayIntersections = i1943[1]
  return i1942
}

Deserializers["GameManager"] = function (request, data, root) {
  var i1944 = root || request.c( 'GameManager' )
  var i1945 = data
  var i1947 = i1945[0]
  var i1946 = new (System.Collections.Generic.List$1(Bridge.ns('GrillPlacement')))
  for(var i = 0; i < i1947.length; i += 2) {
  request.r(i1947[i + 0], i1947[i + 1], 1, i1946, '')
  }
  i1944.Placements = i1946
  request.r(i1945[1], i1945[2], 0, i1944, 'FoodPrefab')
  request.r(i1945[3], i1945[4], 0, i1944, 'PivotLeft')
  request.r(i1945[5], i1945[6], 0, i1944, 'PivotRigth')
  request.r(i1945[7], i1945[8], 0, i1944, 'PivotMid')
  request.r(i1945[9], i1945[10], 0, i1944, 'PivotMaxRigth')
  var i1949 = i1945[11]
  var i1948 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i1949.length; i += 2) {
  request.r(i1949[i + 0], i1949[i + 1], 1, i1948, '')
  }
  i1944.MeatFoodSprites = i1948
  var i1951 = i1945[12]
  var i1950 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i1951.length; i += 2) {
  request.r(i1951[i + 0], i1951[i + 1], 1, i1950, '')
  }
  i1944.GreenFoodSprites = i1950
  var i1953 = i1945[13]
  var i1952 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i1953.length; i += 2) {
  request.r(i1953[i + 0], i1953[i + 1], 1, i1952, '')
  }
  i1944.MixFoodSprites = i1952
  var i1955 = i1945[14]
  var i1954 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i1955.length; i += 2) {
  request.r(i1955[i + 0], i1955[i + 1], 1, i1954, '')
  }
  i1944.ChoosenSprite = i1954
  request.r(i1945[15], i1945[16], 0, i1944, 'Belt')
  i1944.BeltSpeed = i1945[17]
  i1944.FoodSpeed = i1945[18]
  i1944.UseGreenFood = !!i1945[19]
  i1944.UseMeetFood = !!i1945[20]
  i1944.GameOver = !!i1945[21]
  request.r(i1945[22], i1945[23], 0, i1944, 'PanelWin')
  request.r(i1945[24], i1945[25], 0, i1944, 'PlayButton')
  request.r(i1945[26], i1945[27], 0, i1944, 'HandMotion')
  request.r(i1945[28], i1945[29], 0, i1944, 'FirstSprite')
  return i1944
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i1960 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i1961 = data
  request.r(i1961[0], i1961[1], 0, i1960, 'clip')
  request.r(i1961[2], i1961[3], 0, i1960, 'outputAudioMixerGroup')
  i1960.playOnAwake = !!i1961[4]
  i1960.loop = !!i1961[5]
  i1960.time = i1961[6]
  i1960.volume = i1961[7]
  i1960.pitch = i1961[8]
  i1960.enabled = !!i1961[9]
  return i1960
}

Deserializers["GrillPlacement"] = function (request, data, root) {
  var i1962 = root || request.c( 'GrillPlacement' )
  var i1963 = data
  request.r(i1963[0], i1963[1], 0, i1962, 'MyImage')
  request.r(i1963[2], i1963[3], 0, i1962, 'Sprite')
  request.r(i1963[4], i1963[5], 0, i1962, 'InfoTxt')
  var i1965 = i1963[6]
  var i1964 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i1965.length; i += 2) {
  request.r(i1965[i + 0], i1965[i + 1], 1, i1964, '')
  }
  i1962.Spots = i1964
  i1962.Active = !!i1963[7]
  i1962.visibletest = !!i1963[8]
  request.r(i1963[9], i1963[10], 0, i1962, 'DoneImg')
  return i1962
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i1968 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i1969 = data
  i1968.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i1969[0], i1968.main)
  i1968.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i1969[1], i1968.colorBySpeed)
  i1968.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i1969[2], i1968.colorOverLifetime)
  i1968.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i1969[3], i1968.emission)
  i1968.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i1969[4], i1968.rotationBySpeed)
  i1968.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i1969[5], i1968.rotationOverLifetime)
  i1968.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i1969[6], i1968.shape)
  i1968.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i1969[7], i1968.sizeBySpeed)
  i1968.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i1969[8], i1968.sizeOverLifetime)
  i1968.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i1969[9], i1968.textureSheetAnimation)
  i1968.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i1969[10], i1968.velocityOverLifetime)
  i1968.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i1969[11], i1968.noise)
  i1968.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i1969[12], i1968.inheritVelocity)
  i1968.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i1969[13], i1968.forceOverLifetime)
  i1968.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i1969[14], i1968.limitVelocityOverLifetime)
  i1968.useAutoRandomSeed = !!i1969[15]
  i1968.randomSeed = i1969[16]
  return i1968
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i1970 = root || new pc.ParticleSystemMain()
  var i1971 = data
  i1970.duration = i1971[0]
  i1970.loop = !!i1971[1]
  i1970.prewarm = !!i1971[2]
  i1970.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1971[3], i1970.startDelay)
  i1970.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1971[4], i1970.startLifetime)
  i1970.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1971[5], i1970.startSpeed)
  i1970.startSize3D = !!i1971[6]
  i1970.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1971[7], i1970.startSizeX)
  i1970.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1971[8], i1970.startSizeY)
  i1970.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1971[9], i1970.startSizeZ)
  i1970.startRotation3D = !!i1971[10]
  i1970.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1971[11], i1970.startRotationX)
  i1970.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1971[12], i1970.startRotationY)
  i1970.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1971[13], i1970.startRotationZ)
  i1970.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i1971[14], i1970.startColor)
  i1970.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1971[15], i1970.gravityModifier)
  i1970.simulationSpace = i1971[16]
  request.r(i1971[17], i1971[18], 0, i1970, 'customSimulationSpace')
  i1970.simulationSpeed = i1971[19]
  i1970.useUnscaledTime = !!i1971[20]
  i1970.scalingMode = i1971[21]
  i1970.playOnAwake = !!i1971[22]
  i1970.maxParticles = i1971[23]
  i1970.emitterVelocityMode = i1971[24]
  i1970.stopAction = i1971[25]
  return i1970
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i1972 = root || new pc.MinMaxCurve()
  var i1973 = data
  i1972.mode = i1973[0]
  i1972.curveMin = new pc.AnimationCurve( { keys_flow: i1973[1] } )
  i1972.curveMax = new pc.AnimationCurve( { keys_flow: i1973[2] } )
  i1972.curveMultiplier = i1973[3]
  i1972.constantMin = i1973[4]
  i1972.constantMax = i1973[5]
  return i1972
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i1974 = root || new pc.MinMaxGradient()
  var i1975 = data
  i1974.mode = i1975[0]
  i1974.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i1975[1], i1974.gradientMin)
  i1974.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i1975[2], i1974.gradientMax)
  i1974.colorMin = new pc.Color(i1975[3], i1975[4], i1975[5], i1975[6])
  i1974.colorMax = new pc.Color(i1975[7], i1975[8], i1975[9], i1975[10])
  return i1974
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i1976 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i1977 = data
  i1976.mode = i1977[0]
  var i1979 = i1977[1]
  var i1978 = []
  for(var i = 0; i < i1979.length; i += 1) {
    i1978.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i1979[i + 0]) );
  }
  i1976.colorKeys = i1978
  var i1981 = i1977[2]
  var i1980 = []
  for(var i = 0; i < i1981.length; i += 1) {
    i1980.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i1981[i + 0]) );
  }
  i1976.alphaKeys = i1980
  return i1976
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i1982 = root || new pc.ParticleSystemColorBySpeed()
  var i1983 = data
  i1982.enabled = !!i1983[0]
  i1982.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i1983[1], i1982.color)
  i1982.range = new pc.Vec2( i1983[2], i1983[3] )
  return i1982
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i1986 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i1987 = data
  i1986.color = new pc.Color(i1987[0], i1987[1], i1987[2], i1987[3])
  i1986.time = i1987[4]
  return i1986
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i1990 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i1991 = data
  i1990.alpha = i1991[0]
  i1990.time = i1991[1]
  return i1990
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i1992 = root || new pc.ParticleSystemColorOverLifetime()
  var i1993 = data
  i1992.enabled = !!i1993[0]
  i1992.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i1993[1], i1992.color)
  return i1992
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i1994 = root || new pc.ParticleSystemEmitter()
  var i1995 = data
  i1994.enabled = !!i1995[0]
  i1994.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1995[1], i1994.rateOverTime)
  i1994.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1995[2], i1994.rateOverDistance)
  var i1997 = i1995[3]
  var i1996 = []
  for(var i = 0; i < i1997.length; i += 1) {
    i1996.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i1997[i + 0]) );
  }
  i1994.bursts = i1996
  return i1994
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i2000 = root || new pc.ParticleSystemBurst()
  var i2001 = data
  i2000.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2001[0], i2000.count)
  i2000.cycleCount = i2001[1]
  i2000.minCount = i2001[2]
  i2000.maxCount = i2001[3]
  i2000.repeatInterval = i2001[4]
  i2000.time = i2001[5]
  return i2000
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i2002 = root || new pc.ParticleSystemRotationBySpeed()
  var i2003 = data
  i2002.enabled = !!i2003[0]
  i2002.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2003[1], i2002.x)
  i2002.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2003[2], i2002.y)
  i2002.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2003[3], i2002.z)
  i2002.separateAxes = !!i2003[4]
  i2002.range = new pc.Vec2( i2003[5], i2003[6] )
  return i2002
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i2004 = root || new pc.ParticleSystemRotationOverLifetime()
  var i2005 = data
  i2004.enabled = !!i2005[0]
  i2004.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2005[1], i2004.x)
  i2004.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2005[2], i2004.y)
  i2004.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2005[3], i2004.z)
  i2004.separateAxes = !!i2005[4]
  return i2004
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i2006 = root || new pc.ParticleSystemShape()
  var i2007 = data
  i2006.enabled = !!i2007[0]
  i2006.shapeType = i2007[1]
  i2006.randomDirectionAmount = i2007[2]
  i2006.sphericalDirectionAmount = i2007[3]
  i2006.randomPositionAmount = i2007[4]
  i2006.alignToDirection = !!i2007[5]
  i2006.radius = i2007[6]
  i2006.radiusMode = i2007[7]
  i2006.radiusSpread = i2007[8]
  i2006.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2007[9], i2006.radiusSpeed)
  i2006.radiusThickness = i2007[10]
  i2006.angle = i2007[11]
  i2006.length = i2007[12]
  i2006.boxThickness = new pc.Vec3( i2007[13], i2007[14], i2007[15] )
  i2006.meshShapeType = i2007[16]
  request.r(i2007[17], i2007[18], 0, i2006, 'mesh')
  request.r(i2007[19], i2007[20], 0, i2006, 'meshRenderer')
  request.r(i2007[21], i2007[22], 0, i2006, 'skinnedMeshRenderer')
  i2006.useMeshMaterialIndex = !!i2007[23]
  i2006.meshMaterialIndex = i2007[24]
  i2006.useMeshColors = !!i2007[25]
  i2006.normalOffset = i2007[26]
  i2006.arc = i2007[27]
  i2006.arcMode = i2007[28]
  i2006.arcSpread = i2007[29]
  i2006.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2007[30], i2006.arcSpeed)
  i2006.donutRadius = i2007[31]
  i2006.position = new pc.Vec3( i2007[32], i2007[33], i2007[34] )
  i2006.rotation = new pc.Vec3( i2007[35], i2007[36], i2007[37] )
  i2006.scale = new pc.Vec3( i2007[38], i2007[39], i2007[40] )
  return i2006
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i2008 = root || new pc.ParticleSystemSizeBySpeed()
  var i2009 = data
  i2008.enabled = !!i2009[0]
  i2008.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2009[1], i2008.x)
  i2008.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2009[2], i2008.y)
  i2008.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2009[3], i2008.z)
  i2008.separateAxes = !!i2009[4]
  i2008.range = new pc.Vec2( i2009[5], i2009[6] )
  return i2008
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i2010 = root || new pc.ParticleSystemSizeOverLifetime()
  var i2011 = data
  i2010.enabled = !!i2011[0]
  i2010.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2011[1], i2010.x)
  i2010.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2011[2], i2010.y)
  i2010.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2011[3], i2010.z)
  i2010.separateAxes = !!i2011[4]
  return i2010
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i2012 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i2013 = data
  i2012.enabled = !!i2013[0]
  i2012.mode = i2013[1]
  i2012.animation = i2013[2]
  i2012.numTilesX = i2013[3]
  i2012.numTilesY = i2013[4]
  i2012.useRandomRow = !!i2013[5]
  i2012.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2013[6], i2012.frameOverTime)
  i2012.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2013[7], i2012.startFrame)
  i2012.cycleCount = i2013[8]
  i2012.rowIndex = i2013[9]
  i2012.flipU = i2013[10]
  i2012.flipV = i2013[11]
  i2012.spriteCount = i2013[12]
  var i2015 = i2013[13]
  var i2014 = []
  for(var i = 0; i < i2015.length; i += 2) {
  request.r(i2015[i + 0], i2015[i + 1], 2, i2014, '')
  }
  i2012.sprites = i2014
  return i2012
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i2018 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i2019 = data
  i2018.enabled = !!i2019[0]
  i2018.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2019[1], i2018.x)
  i2018.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2019[2], i2018.y)
  i2018.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2019[3], i2018.z)
  i2018.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2019[4], i2018.radial)
  i2018.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2019[5], i2018.speedModifier)
  i2018.space = i2019[6]
  i2018.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2019[7], i2018.orbitalX)
  i2018.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2019[8], i2018.orbitalY)
  i2018.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2019[9], i2018.orbitalZ)
  i2018.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2019[10], i2018.orbitalOffsetX)
  i2018.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2019[11], i2018.orbitalOffsetY)
  i2018.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2019[12], i2018.orbitalOffsetZ)
  return i2018
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i2020 = root || new pc.ParticleSystemNoise()
  var i2021 = data
  i2020.enabled = !!i2021[0]
  i2020.separateAxes = !!i2021[1]
  i2020.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2021[2], i2020.strengthX)
  i2020.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2021[3], i2020.strengthY)
  i2020.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2021[4], i2020.strengthZ)
  i2020.frequency = i2021[5]
  i2020.damping = !!i2021[6]
  i2020.octaveCount = i2021[7]
  i2020.octaveMultiplier = i2021[8]
  i2020.octaveScale = i2021[9]
  i2020.quality = i2021[10]
  i2020.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2021[11], i2020.scrollSpeed)
  i2020.scrollSpeedMultiplier = i2021[12]
  i2020.remapEnabled = !!i2021[13]
  i2020.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2021[14], i2020.remapX)
  i2020.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2021[15], i2020.remapY)
  i2020.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2021[16], i2020.remapZ)
  i2020.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2021[17], i2020.positionAmount)
  i2020.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2021[18], i2020.rotationAmount)
  i2020.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2021[19], i2020.sizeAmount)
  return i2020
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i2022 = root || new pc.ParticleSystemInheritVelocity()
  var i2023 = data
  i2022.enabled = !!i2023[0]
  i2022.mode = i2023[1]
  i2022.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2023[2], i2022.curve)
  return i2022
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i2024 = root || new pc.ParticleSystemForceOverLifetime()
  var i2025 = data
  i2024.enabled = !!i2025[0]
  i2024.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2025[1], i2024.x)
  i2024.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2025[2], i2024.y)
  i2024.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2025[3], i2024.z)
  i2024.space = i2025[4]
  i2024.randomized = !!i2025[5]
  return i2024
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i2026 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i2027 = data
  i2026.enabled = !!i2027[0]
  i2026.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2027[1], i2026.limit)
  i2026.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2027[2], i2026.limitX)
  i2026.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2027[3], i2026.limitY)
  i2026.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2027[4], i2026.limitZ)
  i2026.dampen = i2027[5]
  i2026.separateAxes = !!i2027[6]
  i2026.space = i2027[7]
  i2026.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2027[8], i2026.drag)
  i2026.multiplyDragByParticleSize = !!i2027[9]
  i2026.multiplyDragByParticleVelocity = !!i2027[10]
  return i2026
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i2028 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i2029 = data
  request.r(i2029[0], i2029[1], 0, i2028, 'mesh')
  i2028.meshCount = i2029[2]
  i2028.activeVertexStreamsCount = i2029[3]
  i2028.alignment = i2029[4]
  i2028.renderMode = i2029[5]
  i2028.sortMode = i2029[6]
  i2028.lengthScale = i2029[7]
  i2028.velocityScale = i2029[8]
  i2028.cameraVelocityScale = i2029[9]
  i2028.normalDirection = i2029[10]
  i2028.sortingFudge = i2029[11]
  i2028.minParticleSize = i2029[12]
  i2028.maxParticleSize = i2029[13]
  i2028.pivot = new pc.Vec3( i2029[14], i2029[15], i2029[16] )
  request.r(i2029[17], i2029[18], 0, i2028, 'trailMaterial')
  i2028.applyActiveColorSpace = !!i2029[19]
  i2028.enabled = !!i2029[20]
  request.r(i2029[21], i2029[22], 0, i2028, 'sharedMaterial')
  var i2031 = i2029[23]
  var i2030 = []
  for(var i = 0; i < i2031.length; i += 2) {
  request.r(i2031[i + 0], i2031[i + 1], 2, i2030, '')
  }
  i2028.sharedMaterials = i2030
  i2028.receiveShadows = !!i2029[24]
  i2028.shadowCastingMode = i2029[25]
  i2028.sortingLayerID = i2029[26]
  i2028.sortingOrder = i2029[27]
  i2028.lightmapIndex = i2029[28]
  i2028.lightmapSceneIndex = i2029[29]
  i2028.lightmapScaleOffset = new pc.Vec4( i2029[30], i2029[31], i2029[32], i2029[33] )
  i2028.lightProbeUsage = i2029[34]
  i2028.reflectionProbeUsage = i2029[35]
  return i2028
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D"] = function (request, data, root) {
  var i2032 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D' )
  var i2033 = data
  i2032.bodyType = i2033[0]
  request.r(i2033[1], i2033[2], 0, i2032, 'material')
  i2032.simulated = !!i2033[3]
  i2032.useAutoMass = !!i2033[4]
  i2032.mass = i2033[5]
  i2032.drag = i2033[6]
  i2032.angularDrag = i2033[7]
  i2032.gravityScale = i2033[8]
  i2032.collisionDetectionMode = i2033[9]
  i2032.sleepMode = i2033[10]
  i2032.constraints = i2033[11]
  return i2032
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i2034 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i2035 = data
  request.r(i2035[0], i2035[1], 0, i2034, 'm_FirstSelected')
  i2034.m_sendNavigationEvents = !!i2035[2]
  i2034.m_DragThreshold = i2035[3]
  return i2034
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i2036 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i2037 = data
  i2036.m_HorizontalAxis = i2037[0]
  i2036.m_VerticalAxis = i2037[1]
  i2036.m_SubmitButton = i2037[2]
  i2036.m_CancelButton = i2037[3]
  i2036.m_InputActionsPerSecond = i2037[4]
  i2036.m_RepeatDelay = i2037[5]
  i2036.m_ForceModuleActive = !!i2037[6]
  i2036.m_SendPointerHoverToParent = !!i2037[7]
  return i2036
}

Deserializers["PlayableSettings"] = function (request, data, root) {
  var i2038 = root || request.c( 'PlayableSettings' )
  var i2039 = data
  i2038.m_SkipMainMenu = !!i2039[0]
  i2038.m_UseCTAScreen = !!i2039[1]
  i2038.m_EndcardActivationSendsToStore = !!i2039[2]
  i2038.m_ShowEndcardAfterXTaps = !!i2039[3]
  i2038.m_TapsBeforeShowingEndcard = i2039[4]
  return i2038
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i2040 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i2041 = data
  i2040.ambientIntensity = i2041[0]
  i2040.reflectionIntensity = i2041[1]
  i2040.ambientMode = i2041[2]
  i2040.ambientLight = new pc.Color(i2041[3], i2041[4], i2041[5], i2041[6])
  i2040.ambientSkyColor = new pc.Color(i2041[7], i2041[8], i2041[9], i2041[10])
  i2040.ambientGroundColor = new pc.Color(i2041[11], i2041[12], i2041[13], i2041[14])
  i2040.ambientEquatorColor = new pc.Color(i2041[15], i2041[16], i2041[17], i2041[18])
  i2040.fogColor = new pc.Color(i2041[19], i2041[20], i2041[21], i2041[22])
  i2040.fogEndDistance = i2041[23]
  i2040.fogStartDistance = i2041[24]
  i2040.fogDensity = i2041[25]
  i2040.fog = !!i2041[26]
  request.r(i2041[27], i2041[28], 0, i2040, 'skybox')
  i2040.fogMode = i2041[29]
  var i2043 = i2041[30]
  var i2042 = []
  for(var i = 0; i < i2043.length; i += 1) {
    i2042.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i2043[i + 0]) );
  }
  i2040.lightmaps = i2042
  i2040.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i2041[31], i2040.lightProbes)
  i2040.lightmapsMode = i2041[32]
  i2040.mixedBakeMode = i2041[33]
  i2040.environmentLightingMode = i2041[34]
  i2040.ambientProbe = new pc.SphericalHarmonicsL2(i2041[35])
  i2040.referenceAmbientProbe = new pc.SphericalHarmonicsL2(i2041[36])
  i2040.useReferenceAmbientProbe = !!i2041[37]
  request.r(i2041[38], i2041[39], 0, i2040, 'customReflection')
  request.r(i2041[40], i2041[41], 0, i2040, 'defaultReflection')
  i2040.defaultReflectionMode = i2041[42]
  i2040.defaultReflectionResolution = i2041[43]
  i2040.sunLightObjectId = i2041[44]
  i2040.pixelLightCount = i2041[45]
  i2040.defaultReflectionHDR = !!i2041[46]
  i2040.hasLightDataAsset = !!i2041[47]
  i2040.hasManualGenerate = !!i2041[48]
  return i2040
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i2046 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i2047 = data
  request.r(i2047[0], i2047[1], 0, i2046, 'lightmapColor')
  request.r(i2047[2], i2047[3], 0, i2046, 'lightmapDirection')
  request.r(i2047[4], i2047[5], 0, i2046, 'shadowMask')
  return i2046
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i2048 = root || new UnityEngine.LightProbes()
  var i2049 = data
  return i2048
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i2056 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i2057 = data
  var i2059 = i2057[0]
  var i2058 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i2059.length; i += 1) {
    i2058.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i2059[i + 0]));
  }
  i2056.ShaderCompilationErrors = i2058
  i2056.name = i2057[1]
  i2056.guid = i2057[2]
  var i2061 = i2057[3]
  var i2060 = []
  for(var i = 0; i < i2061.length; i += 1) {
    i2060.push( i2061[i + 0] );
  }
  i2056.shaderDefinedKeywords = i2060
  var i2063 = i2057[4]
  var i2062 = []
  for(var i = 0; i < i2063.length; i += 1) {
    i2062.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i2063[i + 0]) );
  }
  i2056.passes = i2062
  var i2065 = i2057[5]
  var i2064 = []
  for(var i = 0; i < i2065.length; i += 1) {
    i2064.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i2065[i + 0]) );
  }
  i2056.usePasses = i2064
  var i2067 = i2057[6]
  var i2066 = []
  for(var i = 0; i < i2067.length; i += 1) {
    i2066.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i2067[i + 0]) );
  }
  i2056.defaultParameterValues = i2066
  request.r(i2057[7], i2057[8], 0, i2056, 'unityFallbackShader')
  i2056.readDepth = !!i2057[9]
  i2056.hasDepthOnlyPass = !!i2057[10]
  i2056.isCreatedByShaderGraph = !!i2057[11]
  i2056.disableBatching = !!i2057[12]
  i2056.compiled = !!i2057[13]
  return i2056
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i2070 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i2071 = data
  i2070.shaderName = i2071[0]
  i2070.errorMessage = i2071[1]
  return i2070
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i2076 = root || new pc.UnityShaderPass()
  var i2077 = data
  i2076.id = i2077[0]
  i2076.subShaderIndex = i2077[1]
  i2076.name = i2077[2]
  i2076.passType = i2077[3]
  i2076.grabPassTextureName = i2077[4]
  i2076.usePass = !!i2077[5]
  i2076.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2077[6], i2076.zTest)
  i2076.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2077[7], i2076.zWrite)
  i2076.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2077[8], i2076.culling)
  i2076.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2077[9], i2076.blending)
  i2076.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2077[10], i2076.alphaBlending)
  i2076.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2077[11], i2076.colorWriteMask)
  i2076.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2077[12], i2076.offsetUnits)
  i2076.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2077[13], i2076.offsetFactor)
  i2076.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2077[14], i2076.stencilRef)
  i2076.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2077[15], i2076.stencilReadMask)
  i2076.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2077[16], i2076.stencilWriteMask)
  i2076.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2077[17], i2076.stencilOp)
  i2076.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2077[18], i2076.stencilOpFront)
  i2076.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2077[19], i2076.stencilOpBack)
  var i2079 = i2077[20]
  var i2078 = []
  for(var i = 0; i < i2079.length; i += 1) {
    i2078.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i2079[i + 0]) );
  }
  i2076.tags = i2078
  var i2081 = i2077[21]
  var i2080 = []
  for(var i = 0; i < i2081.length; i += 1) {
    i2080.push( i2081[i + 0] );
  }
  i2076.passDefinedKeywords = i2080
  var i2083 = i2077[22]
  var i2082 = []
  for(var i = 0; i < i2083.length; i += 1) {
    i2082.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i2083[i + 0]) );
  }
  i2076.passDefinedKeywordGroups = i2082
  var i2085 = i2077[23]
  var i2084 = []
  for(var i = 0; i < i2085.length; i += 1) {
    i2084.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2085[i + 0]) );
  }
  i2076.variants = i2084
  var i2087 = i2077[24]
  var i2086 = []
  for(var i = 0; i < i2087.length; i += 1) {
    i2086.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2087[i + 0]) );
  }
  i2076.excludedVariants = i2086
  i2076.hasDepthReader = !!i2077[25]
  return i2076
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i2088 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i2089 = data
  i2088.val = i2089[0]
  i2088.name = i2089[1]
  return i2088
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i2090 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i2091 = data
  i2090.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2091[0], i2090.src)
  i2090.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2091[1], i2090.dst)
  i2090.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2091[2], i2090.op)
  return i2090
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i2092 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i2093 = data
  i2092.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2093[0], i2092.pass)
  i2092.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2093[1], i2092.fail)
  i2092.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2093[2], i2092.zFail)
  i2092.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2093[3], i2092.comp)
  return i2092
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i2096 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i2097 = data
  i2096.name = i2097[0]
  i2096.value = i2097[1]
  return i2096
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i2100 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i2101 = data
  var i2103 = i2101[0]
  var i2102 = []
  for(var i = 0; i < i2103.length; i += 1) {
    i2102.push( i2103[i + 0] );
  }
  i2100.keywords = i2102
  i2100.hasDiscard = !!i2101[1]
  return i2100
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i2106 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i2107 = data
  i2106.passId = i2107[0]
  i2106.subShaderIndex = i2107[1]
  var i2109 = i2107[2]
  var i2108 = []
  for(var i = 0; i < i2109.length; i += 1) {
    i2108.push( i2109[i + 0] );
  }
  i2106.keywords = i2108
  i2106.vertexProgram = i2107[3]
  i2106.fragmentProgram = i2107[4]
  i2106.exportedForWebGl2 = !!i2107[5]
  i2106.readDepth = !!i2107[6]
  return i2106
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i2112 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i2113 = data
  request.r(i2113[0], i2113[1], 0, i2112, 'shader')
  i2112.pass = i2113[2]
  return i2112
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i2116 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i2117 = data
  i2116.name = i2117[0]
  i2116.type = i2117[1]
  i2116.value = new pc.Vec4( i2117[2], i2117[3], i2117[4], i2117[5] )
  i2116.textureValue = i2117[6]
  i2116.shaderPropertyFlag = i2117[7]
  return i2116
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i2118 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i2119 = data
  i2118.name = i2119[0]
  request.r(i2119[1], i2119[2], 0, i2118, 'texture')
  i2118.aabb = i2119[3]
  i2118.vertices = i2119[4]
  i2118.triangles = i2119[5]
  i2118.textureRect = UnityEngine.Rect.MinMaxRect(i2119[6], i2119[7], i2119[8], i2119[9])
  i2118.packedRect = UnityEngine.Rect.MinMaxRect(i2119[10], i2119[11], i2119[12], i2119[13])
  i2118.border = new pc.Vec4( i2119[14], i2119[15], i2119[16], i2119[17] )
  i2118.transparency = i2119[18]
  i2118.bounds = i2119[19]
  i2118.pixelsPerUnit = i2119[20]
  i2118.textureWidth = i2119[21]
  i2118.textureHeight = i2119[22]
  i2118.nativeSize = new pc.Vec2( i2119[23], i2119[24] )
  i2118.pivot = new pc.Vec2( i2119[25], i2119[26] )
  i2118.textureRectOffset = new pc.Vec2( i2119[27], i2119[28] )
  return i2118
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i2120 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i2121 = data
  i2120.name = i2121[0]
  return i2120
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i2122 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i2123 = data
  i2122.name = i2123[0]
  i2122.wrapMode = i2123[1]
  i2122.isLooping = !!i2123[2]
  i2122.length = i2123[3]
  var i2125 = i2123[4]
  var i2124 = []
  for(var i = 0; i < i2125.length; i += 1) {
    i2124.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i2125[i + 0]) );
  }
  i2122.curves = i2124
  var i2127 = i2123[5]
  var i2126 = []
  for(var i = 0; i < i2127.length; i += 1) {
    i2126.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i2127[i + 0]) );
  }
  i2122.events = i2126
  i2122.halfPrecision = !!i2123[6]
  i2122._frameRate = i2123[7]
  i2122.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i2123[8], i2122.localBounds)
  i2122.hasMuscleCurves = !!i2123[9]
  var i2129 = i2123[10]
  var i2128 = []
  for(var i = 0; i < i2129.length; i += 1) {
    i2128.push( i2129[i + 0] );
  }
  i2122.clipMuscleConstant = i2128
  i2122.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i2123[11], i2122.clipBindingConstant)
  return i2122
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i2132 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i2133 = data
  i2132.path = i2133[0]
  i2132.hash = i2133[1]
  i2132.componentType = i2133[2]
  i2132.property = i2133[3]
  i2132.keys = i2133[4]
  var i2135 = i2133[5]
  var i2134 = []
  for(var i = 0; i < i2135.length; i += 1) {
    i2134.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i2135[i + 0]) );
  }
  i2132.objectReferenceKeys = i2134
  return i2132
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i2138 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i2139 = data
  i2138.time = i2139[0]
  request.r(i2139[1], i2139[2], 0, i2138, 'value')
  return i2138
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i2142 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i2143 = data
  i2142.functionName = i2143[0]
  i2142.floatParameter = i2143[1]
  i2142.intParameter = i2143[2]
  i2142.stringParameter = i2143[3]
  request.r(i2143[4], i2143[5], 0, i2142, 'objectReferenceParameter')
  i2142.time = i2143[6]
  return i2142
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i2144 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i2145 = data
  i2144.center = new pc.Vec3( i2145[0], i2145[1], i2145[2] )
  i2144.extends = new pc.Vec3( i2145[3], i2145[4], i2145[5] )
  return i2144
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i2148 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i2149 = data
  var i2151 = i2149[0]
  var i2150 = []
  for(var i = 0; i < i2151.length; i += 1) {
    i2150.push( i2151[i + 0] );
  }
  i2148.genericBindings = i2150
  var i2153 = i2149[1]
  var i2152 = []
  for(var i = 0; i < i2153.length; i += 1) {
    i2152.push( i2153[i + 0] );
  }
  i2148.pptrCurveMapping = i2152
  return i2148
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i2154 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i2155 = data
  i2154.name = i2155[0]
  i2154.ascent = i2155[1]
  i2154.originalLineHeight = i2155[2]
  i2154.fontSize = i2155[3]
  var i2157 = i2155[4]
  var i2156 = []
  for(var i = 0; i < i2157.length; i += 1) {
    i2156.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i2157[i + 0]) );
  }
  i2154.characterInfo = i2156
  request.r(i2155[5], i2155[6], 0, i2154, 'texture')
  i2154.originalFontSize = i2155[7]
  return i2154
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i2160 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i2161 = data
  i2160.index = i2161[0]
  i2160.advance = i2161[1]
  i2160.bearing = i2161[2]
  i2160.glyphWidth = i2161[3]
  i2160.glyphHeight = i2161[4]
  i2160.minX = i2161[5]
  i2160.maxX = i2161[6]
  i2160.minY = i2161[7]
  i2160.maxY = i2161[8]
  i2160.uvBottomLeftX = i2161[9]
  i2160.uvBottomLeftY = i2161[10]
  i2160.uvBottomRightX = i2161[11]
  i2160.uvBottomRightY = i2161[12]
  i2160.uvTopLeftX = i2161[13]
  i2160.uvTopLeftY = i2161[14]
  i2160.uvTopRightX = i2161[15]
  i2160.uvTopRightY = i2161[16]
  return i2160
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i2162 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i2163 = data
  i2162.name = i2163[0]
  var i2165 = i2163[1]
  var i2164 = []
  for(var i = 0; i < i2165.length; i += 1) {
    i2164.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i2165[i + 0]) );
  }
  i2162.layers = i2164
  var i2167 = i2163[2]
  var i2166 = []
  for(var i = 0; i < i2167.length; i += 1) {
    i2166.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i2167[i + 0]) );
  }
  i2162.parameters = i2166
  i2162.animationClips = i2163[3]
  i2162.avatarUnsupported = i2163[4]
  return i2162
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i2170 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i2171 = data
  i2170.name = i2171[0]
  i2170.defaultWeight = i2171[1]
  i2170.blendingMode = i2171[2]
  i2170.avatarMask = i2171[3]
  i2170.syncedLayerIndex = i2171[4]
  i2170.syncedLayerAffectsTiming = !!i2171[5]
  i2170.syncedLayers = i2171[6]
  i2170.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i2171[7], i2170.stateMachine)
  return i2170
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i2172 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i2173 = data
  i2172.id = i2173[0]
  i2172.name = i2173[1]
  i2172.path = i2173[2]
  var i2175 = i2173[3]
  var i2174 = []
  for(var i = 0; i < i2175.length; i += 1) {
    i2174.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i2175[i + 0]) );
  }
  i2172.states = i2174
  var i2177 = i2173[4]
  var i2176 = []
  for(var i = 0; i < i2177.length; i += 1) {
    i2176.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i2177[i + 0]) );
  }
  i2172.machines = i2176
  var i2179 = i2173[5]
  var i2178 = []
  for(var i = 0; i < i2179.length; i += 1) {
    i2178.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i2179[i + 0]) );
  }
  i2172.entryStateTransitions = i2178
  var i2181 = i2173[6]
  var i2180 = []
  for(var i = 0; i < i2181.length; i += 1) {
    i2180.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i2181[i + 0]) );
  }
  i2172.exitStateTransitions = i2180
  var i2183 = i2173[7]
  var i2182 = []
  for(var i = 0; i < i2183.length; i += 1) {
    i2182.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i2183[i + 0]) );
  }
  i2172.anyStateTransitions = i2182
  i2172.defaultStateId = i2173[8]
  return i2172
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i2186 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i2187 = data
  i2186.id = i2187[0]
  i2186.name = i2187[1]
  i2186.cycleOffset = i2187[2]
  i2186.cycleOffsetParameter = i2187[3]
  i2186.cycleOffsetParameterActive = !!i2187[4]
  i2186.mirror = !!i2187[5]
  i2186.mirrorParameter = i2187[6]
  i2186.mirrorParameterActive = !!i2187[7]
  i2186.motionId = i2187[8]
  i2186.nameHash = i2187[9]
  i2186.fullPathHash = i2187[10]
  i2186.speed = i2187[11]
  i2186.speedParameter = i2187[12]
  i2186.speedParameterActive = !!i2187[13]
  i2186.tag = i2187[14]
  i2186.tagHash = i2187[15]
  i2186.writeDefaultValues = !!i2187[16]
  var i2189 = i2187[17]
  var i2188 = []
  for(var i = 0; i < i2189.length; i += 2) {
  request.r(i2189[i + 0], i2189[i + 1], 2, i2188, '')
  }
  i2186.behaviours = i2188
  var i2191 = i2187[18]
  var i2190 = []
  for(var i = 0; i < i2191.length; i += 1) {
    i2190.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i2191[i + 0]) );
  }
  i2186.transitions = i2190
  return i2186
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i2196 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i2197 = data
  i2196.fullPath = i2197[0]
  i2196.canTransitionToSelf = !!i2197[1]
  i2196.duration = i2197[2]
  i2196.exitTime = i2197[3]
  i2196.hasExitTime = !!i2197[4]
  i2196.hasFixedDuration = !!i2197[5]
  i2196.interruptionSource = i2197[6]
  i2196.offset = i2197[7]
  i2196.orderedInterruption = !!i2197[8]
  i2196.destinationStateId = i2197[9]
  i2196.isExit = !!i2197[10]
  i2196.mute = !!i2197[11]
  i2196.solo = !!i2197[12]
  var i2199 = i2197[13]
  var i2198 = []
  for(var i = 0; i < i2199.length; i += 1) {
    i2198.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i2199[i + 0]) );
  }
  i2196.conditions = i2198
  return i2196
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i2202 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i2203 = data
  i2202.mode = i2203[0]
  i2202.parameter = i2203[1]
  i2202.threshold = i2203[2]
  return i2202
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i2208 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i2209 = data
  i2208.destinationStateId = i2209[0]
  i2208.isExit = !!i2209[1]
  i2208.mute = !!i2209[2]
  i2208.solo = !!i2209[3]
  var i2211 = i2209[4]
  var i2210 = []
  for(var i = 0; i < i2211.length; i += 1) {
    i2210.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i2211[i + 0]) );
  }
  i2208.conditions = i2210
  return i2208
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i2214 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i2215 = data
  i2214.defaultBool = !!i2215[0]
  i2214.defaultFloat = i2215[1]
  i2214.defaultInt = i2215[2]
  i2214.name = i2215[3]
  i2214.nameHash = i2215[4]
  i2214.type = i2215[5]
  return i2214
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i2216 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i2217 = data
  i2216.name = i2217[0]
  i2216.bytes64 = i2217[1]
  i2216.data = i2217[2]
  return i2216
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i2218 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i2219 = data
  request.r(i2219[0], i2219[1], 0, i2218, 'atlas')
  i2218.normalStyle = i2219[2]
  i2218.normalSpacingOffset = i2219[3]
  i2218.boldStyle = i2219[4]
  i2218.boldSpacing = i2219[5]
  i2218.italicStyle = i2219[6]
  i2218.tabSize = i2219[7]
  i2218.hashCode = i2219[8]
  request.r(i2219[9], i2219[10], 0, i2218, 'material')
  i2218.materialHashCode = i2219[11]
  i2218.m_Version = i2219[12]
  i2218.m_SourceFontFileGUID = i2219[13]
  request.r(i2219[14], i2219[15], 0, i2218, 'm_SourceFontFile_EditorRef')
  request.r(i2219[16], i2219[17], 0, i2218, 'm_SourceFontFile')
  i2218.m_AtlasPopulationMode = i2219[18]
  i2218.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i2219[19], i2218.m_FaceInfo)
  var i2221 = i2219[20]
  var i2220 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i2221.length; i += 1) {
    i2220.add(request.d('UnityEngine.TextCore.Glyph', i2221[i + 0]));
  }
  i2218.m_GlyphTable = i2220
  var i2223 = i2219[21]
  var i2222 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i2223.length; i += 1) {
    i2222.add(request.d('TMPro.TMP_Character', i2223[i + 0]));
  }
  i2218.m_CharacterTable = i2222
  var i2225 = i2219[22]
  var i2224 = []
  for(var i = 0; i < i2225.length; i += 2) {
  request.r(i2225[i + 0], i2225[i + 1], 2, i2224, '')
  }
  i2218.m_AtlasTextures = i2224
  i2218.m_AtlasTextureIndex = i2219[23]
  i2218.m_IsMultiAtlasTexturesEnabled = !!i2219[24]
  i2218.m_ClearDynamicDataOnBuild = !!i2219[25]
  var i2227 = i2219[26]
  var i2226 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i2227.length; i += 1) {
    i2226.add(request.d('UnityEngine.TextCore.GlyphRect', i2227[i + 0]));
  }
  i2218.m_UsedGlyphRects = i2226
  var i2229 = i2219[27]
  var i2228 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i2229.length; i += 1) {
    i2228.add(request.d('UnityEngine.TextCore.GlyphRect', i2229[i + 0]));
  }
  i2218.m_FreeGlyphRects = i2228
  i2218.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i2219[28], i2218.m_fontInfo)
  i2218.m_AtlasWidth = i2219[29]
  i2218.m_AtlasHeight = i2219[30]
  i2218.m_AtlasPadding = i2219[31]
  i2218.m_AtlasRenderMode = i2219[32]
  var i2231 = i2219[33]
  var i2230 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i2231.length; i += 1) {
    i2230.add(request.d('TMPro.TMP_Glyph', i2231[i + 0]));
  }
  i2218.m_glyphInfoList = i2230
  i2218.m_KerningTable = request.d('TMPro.KerningTable', i2219[34], i2218.m_KerningTable)
  i2218.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i2219[35], i2218.m_FontFeatureTable)
  var i2233 = i2219[36]
  var i2232 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i2233.length; i += 2) {
  request.r(i2233[i + 0], i2233[i + 1], 1, i2232, '')
  }
  i2218.fallbackFontAssets = i2232
  var i2235 = i2219[37]
  var i2234 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i2235.length; i += 2) {
  request.r(i2235[i + 0], i2235[i + 1], 1, i2234, '')
  }
  i2218.m_FallbackFontAssetTable = i2234
  i2218.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i2219[38], i2218.m_CreationSettings)
  var i2237 = i2219[39]
  var i2236 = []
  for(var i = 0; i < i2237.length; i += 1) {
    i2236.push( request.d('TMPro.TMP_FontWeightPair', i2237[i + 0]) );
  }
  i2218.m_FontWeightTable = i2236
  var i2239 = i2219[40]
  var i2238 = []
  for(var i = 0; i < i2239.length; i += 1) {
    i2238.push( request.d('TMPro.TMP_FontWeightPair', i2239[i + 0]) );
  }
  i2218.fontWeights = i2238
  return i2218
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i2240 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i2241 = data
  i2240.m_FaceIndex = i2241[0]
  i2240.m_FamilyName = i2241[1]
  i2240.m_StyleName = i2241[2]
  i2240.m_PointSize = i2241[3]
  i2240.m_Scale = i2241[4]
  i2240.m_UnitsPerEM = i2241[5]
  i2240.m_LineHeight = i2241[6]
  i2240.m_AscentLine = i2241[7]
  i2240.m_CapLine = i2241[8]
  i2240.m_MeanLine = i2241[9]
  i2240.m_Baseline = i2241[10]
  i2240.m_DescentLine = i2241[11]
  i2240.m_SuperscriptOffset = i2241[12]
  i2240.m_SuperscriptSize = i2241[13]
  i2240.m_SubscriptOffset = i2241[14]
  i2240.m_SubscriptSize = i2241[15]
  i2240.m_UnderlineOffset = i2241[16]
  i2240.m_UnderlineThickness = i2241[17]
  i2240.m_StrikethroughOffset = i2241[18]
  i2240.m_StrikethroughThickness = i2241[19]
  i2240.m_TabWidth = i2241[20]
  return i2240
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i2244 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i2245 = data
  i2244.m_Index = i2245[0]
  i2244.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i2245[1], i2244.m_Metrics)
  i2244.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i2245[2], i2244.m_GlyphRect)
  i2244.m_Scale = i2245[3]
  i2244.m_AtlasIndex = i2245[4]
  i2244.m_ClassDefinitionType = i2245[5]
  return i2244
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i2246 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i2247 = data
  i2246.m_Width = i2247[0]
  i2246.m_Height = i2247[1]
  i2246.m_HorizontalBearingX = i2247[2]
  i2246.m_HorizontalBearingY = i2247[3]
  i2246.m_HorizontalAdvance = i2247[4]
  return i2246
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i2248 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i2249 = data
  i2248.m_X = i2249[0]
  i2248.m_Y = i2249[1]
  i2248.m_Width = i2249[2]
  i2248.m_Height = i2249[3]
  return i2248
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i2252 = root || request.c( 'TMPro.TMP_Character' )
  var i2253 = data
  i2252.m_ElementType = i2253[0]
  i2252.m_Unicode = i2253[1]
  i2252.m_GlyphIndex = i2253[2]
  i2252.m_Scale = i2253[3]
  return i2252
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i2258 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i2259 = data
  i2258.Name = i2259[0]
  i2258.PointSize = i2259[1]
  i2258.Scale = i2259[2]
  i2258.CharacterCount = i2259[3]
  i2258.LineHeight = i2259[4]
  i2258.Baseline = i2259[5]
  i2258.Ascender = i2259[6]
  i2258.CapHeight = i2259[7]
  i2258.Descender = i2259[8]
  i2258.CenterLine = i2259[9]
  i2258.SuperscriptOffset = i2259[10]
  i2258.SubscriptOffset = i2259[11]
  i2258.SubSize = i2259[12]
  i2258.Underline = i2259[13]
  i2258.UnderlineThickness = i2259[14]
  i2258.strikethrough = i2259[15]
  i2258.strikethroughThickness = i2259[16]
  i2258.TabWidth = i2259[17]
  i2258.Padding = i2259[18]
  i2258.AtlasWidth = i2259[19]
  i2258.AtlasHeight = i2259[20]
  return i2258
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i2262 = root || request.c( 'TMPro.TMP_Glyph' )
  var i2263 = data
  i2262.id = i2263[0]
  i2262.x = i2263[1]
  i2262.y = i2263[2]
  i2262.width = i2263[3]
  i2262.height = i2263[4]
  i2262.xOffset = i2263[5]
  i2262.yOffset = i2263[6]
  i2262.xAdvance = i2263[7]
  i2262.scale = i2263[8]
  return i2262
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i2264 = root || request.c( 'TMPro.KerningTable' )
  var i2265 = data
  var i2267 = i2265[0]
  var i2266 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i2267.length; i += 1) {
    i2266.add(request.d('TMPro.KerningPair', i2267[i + 0]));
  }
  i2264.kerningPairs = i2266
  return i2264
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i2270 = root || request.c( 'TMPro.KerningPair' )
  var i2271 = data
  i2270.xOffset = i2271[0]
  i2270.m_FirstGlyph = i2271[1]
  i2270.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i2271[2], i2270.m_FirstGlyphAdjustments)
  i2270.m_SecondGlyph = i2271[3]
  i2270.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i2271[4], i2270.m_SecondGlyphAdjustments)
  i2270.m_IgnoreSpacingAdjustments = !!i2271[5]
  return i2270
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i2272 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i2273 = data
  var i2275 = i2273[0]
  var i2274 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i2275.length; i += 1) {
    i2274.add(request.d('TMPro.TMP_GlyphPairAdjustmentRecord', i2275[i + 0]));
  }
  i2272.m_GlyphPairAdjustmentRecords = i2274
  return i2272
}

Deserializers["TMPro.TMP_GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i2278 = root || request.c( 'TMPro.TMP_GlyphPairAdjustmentRecord' )
  var i2279 = data
  i2278.m_FirstAdjustmentRecord = request.d('TMPro.TMP_GlyphAdjustmentRecord', i2279[0], i2278.m_FirstAdjustmentRecord)
  i2278.m_SecondAdjustmentRecord = request.d('TMPro.TMP_GlyphAdjustmentRecord', i2279[1], i2278.m_SecondAdjustmentRecord)
  i2278.m_FeatureLookupFlags = i2279[2]
  return i2278
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i2282 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i2283 = data
  i2282.sourceFontFileName = i2283[0]
  i2282.sourceFontFileGUID = i2283[1]
  i2282.pointSizeSamplingMode = i2283[2]
  i2282.pointSize = i2283[3]
  i2282.padding = i2283[4]
  i2282.packingMode = i2283[5]
  i2282.atlasWidth = i2283[6]
  i2282.atlasHeight = i2283[7]
  i2282.characterSetSelectionMode = i2283[8]
  i2282.characterSequence = i2283[9]
  i2282.referencedFontAssetGUID = i2283[10]
  i2282.referencedTextAssetGUID = i2283[11]
  i2282.fontStyle = i2283[12]
  i2282.fontStyleModifier = i2283[13]
  i2282.renderMode = i2283[14]
  i2282.includeFontFeatures = !!i2283[15]
  return i2282
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i2286 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i2287 = data
  request.r(i2287[0], i2287[1], 0, i2286, 'regularTypeface')
  request.r(i2287[2], i2287[3], 0, i2286, 'italicTypeface')
  return i2286
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i2288 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i2289 = data
  i2288.useSafeMode = !!i2289[0]
  i2288.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i2289[1], i2288.safeModeOptions)
  i2288.timeScale = i2289[2]
  i2288.unscaledTimeScale = i2289[3]
  i2288.useSmoothDeltaTime = !!i2289[4]
  i2288.maxSmoothUnscaledTime = i2289[5]
  i2288.rewindCallbackMode = i2289[6]
  i2288.showUnityEditorReport = !!i2289[7]
  i2288.logBehaviour = i2289[8]
  i2288.drawGizmos = !!i2289[9]
  i2288.defaultRecyclable = !!i2289[10]
  i2288.defaultAutoPlay = i2289[11]
  i2288.defaultUpdateType = i2289[12]
  i2288.defaultTimeScaleIndependent = !!i2289[13]
  i2288.defaultEaseType = i2289[14]
  i2288.defaultEaseOvershootOrAmplitude = i2289[15]
  i2288.defaultEasePeriod = i2289[16]
  i2288.defaultAutoKill = !!i2289[17]
  i2288.defaultLoopType = i2289[18]
  i2288.debugMode = !!i2289[19]
  i2288.debugStoreTargetId = !!i2289[20]
  i2288.showPreviewPanel = !!i2289[21]
  i2288.storeSettingsLocation = i2289[22]
  i2288.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i2289[23], i2288.modules)
  i2288.createASMDEF = !!i2289[24]
  i2288.showPlayingTweens = !!i2289[25]
  i2288.showPausedTweens = !!i2289[26]
  return i2288
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i2290 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i2291 = data
  i2290.logBehaviour = i2291[0]
  i2290.nestedTweenFailureBehaviour = i2291[1]
  return i2290
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i2292 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i2293 = data
  i2292.showPanel = !!i2293[0]
  i2292.audioEnabled = !!i2293[1]
  i2292.physicsEnabled = !!i2293[2]
  i2292.physics2DEnabled = !!i2293[3]
  i2292.spriteEnabled = !!i2293[4]
  i2292.uiEnabled = !!i2293[5]
  i2292.textMeshProEnabled = !!i2293[6]
  i2292.tk2DEnabled = !!i2293[7]
  i2292.deAudioEnabled = !!i2293[8]
  i2292.deUnityExtendedEnabled = !!i2293[9]
  i2292.epoOutlineEnabled = !!i2293[10]
  return i2292
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i2294 = root || request.c( 'TMPro.TMP_Settings' )
  var i2295 = data
  i2294.m_enableWordWrapping = !!i2295[0]
  i2294.m_enableKerning = !!i2295[1]
  i2294.m_enableExtraPadding = !!i2295[2]
  i2294.m_enableTintAllSprites = !!i2295[3]
  i2294.m_enableParseEscapeCharacters = !!i2295[4]
  i2294.m_EnableRaycastTarget = !!i2295[5]
  i2294.m_GetFontFeaturesAtRuntime = !!i2295[6]
  i2294.m_missingGlyphCharacter = i2295[7]
  i2294.m_warningsDisabled = !!i2295[8]
  request.r(i2295[9], i2295[10], 0, i2294, 'm_defaultFontAsset')
  i2294.m_defaultFontAssetPath = i2295[11]
  i2294.m_defaultFontSize = i2295[12]
  i2294.m_defaultAutoSizeMinRatio = i2295[13]
  i2294.m_defaultAutoSizeMaxRatio = i2295[14]
  i2294.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i2295[15], i2295[16] )
  i2294.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i2295[17], i2295[18] )
  i2294.m_autoSizeTextContainer = !!i2295[19]
  i2294.m_IsTextObjectScaleStatic = !!i2295[20]
  var i2297 = i2295[21]
  var i2296 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i2297.length; i += 2) {
  request.r(i2297[i + 0], i2297[i + 1], 1, i2296, '')
  }
  i2294.m_fallbackFontAssets = i2296
  i2294.m_matchMaterialPreset = !!i2295[22]
  request.r(i2295[23], i2295[24], 0, i2294, 'm_defaultSpriteAsset')
  i2294.m_defaultSpriteAssetPath = i2295[25]
  i2294.m_enableEmojiSupport = !!i2295[26]
  i2294.m_MissingCharacterSpriteUnicode = i2295[27]
  i2294.m_defaultColorGradientPresetsPath = i2295[28]
  request.r(i2295[29], i2295[30], 0, i2294, 'm_defaultStyleSheet')
  i2294.m_StyleSheetsResourcePath = i2295[31]
  request.r(i2295[32], i2295[33], 0, i2294, 'm_leadingCharacters')
  request.r(i2295[34], i2295[35], 0, i2294, 'm_followingCharacters')
  i2294.m_UseModernHangulLineBreakingRules = !!i2295[36]
  return i2294
}

Deserializers["TMPro.TMP_GlyphAdjustmentRecord"] = function (request, data, root) {
  var i2298 = root || request.c( 'TMPro.TMP_GlyphAdjustmentRecord' )
  var i2299 = data
  i2298.m_GlyphIndex = i2299[0]
  i2298.m_GlyphValueRecord = request.d('TMPro.TMP_GlyphValueRecord', i2299[1], i2298.m_GlyphValueRecord)
  return i2298
}

Deserializers["TMPro.TMP_GlyphValueRecord"] = function (request, data, root) {
  var i2300 = root || request.c( 'TMPro.TMP_GlyphValueRecord' )
  var i2301 = data
  i2300.m_XPlacement = i2301[0]
  i2300.m_YPlacement = i2301[1]
  i2300.m_XAdvance = i2301[2]
  i2300.m_YAdvance = i2301[3]
  return i2300
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i2302 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i2303 = data
  request.r(i2303[0], i2303[1], 0, i2302, 'spriteSheet')
  var i2305 = i2303[2]
  var i2304 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i2305.length; i += 1) {
    i2304.add(request.d('TMPro.TMP_Sprite', i2305[i + 0]));
  }
  i2302.spriteInfoList = i2304
  var i2307 = i2303[3]
  var i2306 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i2307.length; i += 2) {
  request.r(i2307[i + 0], i2307[i + 1], 1, i2306, '')
  }
  i2302.fallbackSpriteAssets = i2306
  i2302.hashCode = i2303[4]
  request.r(i2303[5], i2303[6], 0, i2302, 'material')
  i2302.materialHashCode = i2303[7]
  i2302.m_Version = i2303[8]
  i2302.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i2303[9], i2302.m_FaceInfo)
  var i2309 = i2303[10]
  var i2308 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i2309.length; i += 1) {
    i2308.add(request.d('TMPro.TMP_SpriteCharacter', i2309[i + 0]));
  }
  i2302.m_SpriteCharacterTable = i2308
  var i2311 = i2303[11]
  var i2310 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i2311.length; i += 1) {
    i2310.add(request.d('TMPro.TMP_SpriteGlyph', i2311[i + 0]));
  }
  i2302.m_SpriteGlyphTable = i2310
  return i2302
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i2314 = root || request.c( 'TMPro.TMP_Sprite' )
  var i2315 = data
  i2314.name = i2315[0]
  i2314.hashCode = i2315[1]
  i2314.unicode = i2315[2]
  i2314.pivot = new pc.Vec2( i2315[3], i2315[4] )
  request.r(i2315[5], i2315[6], 0, i2314, 'sprite')
  i2314.id = i2315[7]
  i2314.x = i2315[8]
  i2314.y = i2315[9]
  i2314.width = i2315[10]
  i2314.height = i2315[11]
  i2314.xOffset = i2315[12]
  i2314.yOffset = i2315[13]
  i2314.xAdvance = i2315[14]
  i2314.scale = i2315[15]
  return i2314
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i2320 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i2321 = data
  i2320.m_Name = i2321[0]
  i2320.m_HashCode = i2321[1]
  i2320.m_ElementType = i2321[2]
  i2320.m_Unicode = i2321[3]
  i2320.m_GlyphIndex = i2321[4]
  i2320.m_Scale = i2321[5]
  return i2320
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i2324 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i2325 = data
  request.r(i2325[0], i2325[1], 0, i2324, 'sprite')
  i2324.m_Index = i2325[2]
  i2324.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i2325[3], i2324.m_Metrics)
  i2324.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i2325[4], i2324.m_GlyphRect)
  i2324.m_Scale = i2325[5]
  i2324.m_AtlasIndex = i2325[6]
  i2324.m_ClassDefinitionType = i2325[7]
  return i2324
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i2326 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i2327 = data
  var i2329 = i2327[0]
  var i2328 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i2329.length; i += 1) {
    i2328.add(request.d('TMPro.TMP_Style', i2329[i + 0]));
  }
  i2326.m_StyleList = i2328
  return i2326
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i2332 = root || request.c( 'TMPro.TMP_Style' )
  var i2333 = data
  i2332.m_Name = i2333[0]
  i2332.m_HashCode = i2333[1]
  i2332.m_OpeningDefinition = i2333[2]
  i2332.m_ClosingDefinition = i2333[3]
  i2332.m_OpeningTagArray = i2333[4]
  i2332.m_ClosingTagArray = i2333[5]
  i2332.m_OpeningTagUnicodeArray = i2333[6]
  i2332.m_ClosingTagUnicodeArray = i2333[7]
  return i2332
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i2334 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i2335 = data
  var i2337 = i2335[0]
  var i2336 = []
  for(var i = 0; i < i2337.length; i += 1) {
    i2336.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i2337[i + 0]) );
  }
  i2334.files = i2336
  i2334.componentToPrefabIds = i2335[1]
  return i2334
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i2340 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i2341 = data
  i2340.path = i2341[0]
  request.r(i2341[1], i2341[2], 0, i2340, 'unityObject')
  return i2340
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i2342 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i2343 = data
  var i2345 = i2343[0]
  var i2344 = []
  for(var i = 0; i < i2345.length; i += 1) {
    i2344.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i2345[i + 0]) );
  }
  i2342.scriptsExecutionOrder = i2344
  var i2347 = i2343[1]
  var i2346 = []
  for(var i = 0; i < i2347.length; i += 1) {
    i2346.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i2347[i + 0]) );
  }
  i2342.sortingLayers = i2346
  var i2349 = i2343[2]
  var i2348 = []
  for(var i = 0; i < i2349.length; i += 1) {
    i2348.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i2349[i + 0]) );
  }
  i2342.cullingLayers = i2348
  i2342.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i2343[3], i2342.timeSettings)
  i2342.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i2343[4], i2342.physicsSettings)
  i2342.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i2343[5], i2342.physics2DSettings)
  i2342.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2343[6], i2342.qualitySettings)
  i2342.enableRealtimeShadows = !!i2343[7]
  i2342.enableAutoInstancing = !!i2343[8]
  i2342.enableStaticBatching = !!i2343[9]
  i2342.enableDynamicBatching = !!i2343[10]
  i2342.lightmapEncodingQuality = i2343[11]
  i2342.desiredColorSpace = i2343[12]
  var i2351 = i2343[13]
  var i2350 = []
  for(var i = 0; i < i2351.length; i += 1) {
    i2350.push( i2351[i + 0] );
  }
  i2342.allTags = i2350
  return i2342
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i2354 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i2355 = data
  i2354.name = i2355[0]
  i2354.value = i2355[1]
  return i2354
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i2358 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i2359 = data
  i2358.id = i2359[0]
  i2358.name = i2359[1]
  i2358.value = i2359[2]
  return i2358
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i2362 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i2363 = data
  i2362.id = i2363[0]
  i2362.name = i2363[1]
  return i2362
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i2364 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i2365 = data
  i2364.fixedDeltaTime = i2365[0]
  i2364.maximumDeltaTime = i2365[1]
  i2364.timeScale = i2365[2]
  i2364.maximumParticleTimestep = i2365[3]
  return i2364
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i2366 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i2367 = data
  i2366.gravity = new pc.Vec3( i2367[0], i2367[1], i2367[2] )
  i2366.defaultSolverIterations = i2367[3]
  i2366.bounceThreshold = i2367[4]
  i2366.autoSyncTransforms = !!i2367[5]
  i2366.autoSimulation = !!i2367[6]
  var i2369 = i2367[7]
  var i2368 = []
  for(var i = 0; i < i2369.length; i += 1) {
    i2368.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i2369[i + 0]) );
  }
  i2366.collisionMatrix = i2368
  return i2366
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i2372 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i2373 = data
  i2372.enabled = !!i2373[0]
  i2372.layerId = i2373[1]
  i2372.otherLayerId = i2373[2]
  return i2372
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i2374 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i2375 = data
  request.r(i2375[0], i2375[1], 0, i2374, 'material')
  i2374.gravity = new pc.Vec2( i2375[2], i2375[3] )
  i2374.positionIterations = i2375[4]
  i2374.velocityIterations = i2375[5]
  i2374.velocityThreshold = i2375[6]
  i2374.maxLinearCorrection = i2375[7]
  i2374.maxAngularCorrection = i2375[8]
  i2374.maxTranslationSpeed = i2375[9]
  i2374.maxRotationSpeed = i2375[10]
  i2374.baumgarteScale = i2375[11]
  i2374.baumgarteTOIScale = i2375[12]
  i2374.timeToSleep = i2375[13]
  i2374.linearSleepTolerance = i2375[14]
  i2374.angularSleepTolerance = i2375[15]
  i2374.defaultContactOffset = i2375[16]
  i2374.autoSimulation = !!i2375[17]
  i2374.queriesHitTriggers = !!i2375[18]
  i2374.queriesStartInColliders = !!i2375[19]
  i2374.callbacksOnDisable = !!i2375[20]
  i2374.reuseCollisionCallbacks = !!i2375[21]
  i2374.autoSyncTransforms = !!i2375[22]
  var i2377 = i2375[23]
  var i2376 = []
  for(var i = 0; i < i2377.length; i += 1) {
    i2376.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i2377[i + 0]) );
  }
  i2374.collisionMatrix = i2376
  return i2374
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i2380 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i2381 = data
  i2380.enabled = !!i2381[0]
  i2380.layerId = i2381[1]
  i2380.otherLayerId = i2381[2]
  return i2380
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i2382 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i2383 = data
  var i2385 = i2383[0]
  var i2384 = []
  for(var i = 0; i < i2385.length; i += 1) {
    i2384.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2385[i + 0]) );
  }
  i2382.qualityLevels = i2384
  var i2387 = i2383[1]
  var i2386 = []
  for(var i = 0; i < i2387.length; i += 1) {
    i2386.push( i2387[i + 0] );
  }
  i2382.names = i2386
  i2382.shadows = i2383[2]
  i2382.anisotropicFiltering = i2383[3]
  i2382.antiAliasing = i2383[4]
  i2382.lodBias = i2383[5]
  i2382.shadowCascades = i2383[6]
  i2382.shadowDistance = i2383[7]
  i2382.shadowmaskMode = i2383[8]
  i2382.shadowProjection = i2383[9]
  i2382.shadowResolution = i2383[10]
  i2382.softParticles = !!i2383[11]
  i2382.softVegetation = !!i2383[12]
  i2382.activeColorSpace = i2383[13]
  i2382.desiredColorSpace = i2383[14]
  i2382.masterTextureLimit = i2383[15]
  i2382.maxQueuedFrames = i2383[16]
  i2382.particleRaycastBudget = i2383[17]
  i2382.pixelLightCount = i2383[18]
  i2382.realtimeReflectionProbes = !!i2383[19]
  i2382.shadowCascade2Split = i2383[20]
  i2382.shadowCascade4Split = new pc.Vec3( i2383[21], i2383[22], i2383[23] )
  i2382.streamingMipmapsActive = !!i2383[24]
  i2382.vSyncCount = i2383[25]
  i2382.asyncUploadBufferSize = i2383[26]
  i2382.asyncUploadTimeSlice = i2383[27]
  i2382.billboardsFaceCameraPosition = !!i2383[28]
  i2382.shadowNearPlaneOffset = i2383[29]
  i2382.streamingMipmapsMemoryBudget = i2383[30]
  i2382.maximumLODLevel = i2383[31]
  i2382.streamingMipmapsAddAllCameras = !!i2383[32]
  i2382.streamingMipmapsMaxLevelReduction = i2383[33]
  i2382.streamingMipmapsRenderersPerFrame = i2383[34]
  i2382.resolutionScalingFixedDPIFactor = i2383[35]
  i2382.streamingMipmapsMaxFileIORequests = i2383[36]
  i2382.currentQualityLevel = i2383[37]
  return i2382
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i2390 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i2391 = data
  i2390.xPlacement = i2391[0]
  i2390.yPlacement = i2391[1]
  i2390.xAdvance = i2391[2]
  i2390.yAdvance = i2391[3]
  return i2390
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

Deserializers.creativeName = "GRV_PL40_MIXEDFOOD_TL_LUNA_AR_TV";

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

Deserializers.buildID = "e5ae8ca9-4297-452f-ba3f-320e4d0526cd";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEditor","Recorder","RecorderWindow","RuntimeInit"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

