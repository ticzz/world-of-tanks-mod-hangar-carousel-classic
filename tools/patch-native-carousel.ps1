[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [string]$GameRoot,
    [Parameter(Mandatory = $true)]
    [string]$OutputPath
)

$ErrorActionPreference = 'Stop'
$GameRoot = [IO.Path]::GetFullPath($GameRoot)
$OutputPath = [IO.Path]::GetFullPath($OutputPath)
$profiles = @(
    @{
        Name = '2.4.1.0'
        PackagePath = Join-Path $GameRoot 'res\packages\gui-part2.pkg'
        EntryPath = 'gui/gameface/_dist/production/mono/hangar/main/bundle.js'
        SupportedHashes = @(
            '0F70F90D3ED8154F46BAE0C02D13497C8CC2134035205B2D9FD1DC5EF511DF47',
            'BC947B3D9EE261181F8903AFC297F34451F5A0328875F92DDA3F5C3FFDC044DC',
            '81BA2BAF167F428204E161E6CC058D657D60CA048CBE687641C6910F4F286250',
            'C0B7F2581C60D1E0E0344ED9BE286B11259A6A9652340B793E86BD18CD0D7AF0',
            'D75F3FC38CD6310805B424136D497F61871E06B2C3781181CD9E032076594FC7'
        )
    },
    @{
        Name = '2.4.0.x'
        PackagePath = Join-Path $GameRoot 'res\packages\gui-part3.pkg'
        EntryPath = 'gui/gameface/_dist/production/mono/hangar/views/main/main.html/bundle.js'
        SupportedHashes = @(
            '98D4D4060C141B5728F9126E4B43AD9E0E0BD6BA3FC72E14156391DB54737FBA',
            '8FF6818718F1DBB5E6954F83B3C64E3CB32B584F771BA7AF5355EF81AC803902',
            'F9A373D36D8B17D4067A1852FD971B7D102C3662F60983B3257ADE152B7D0E9A'
        )
    }
)

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem
$profile = $null
$sourceBytes = $null
foreach ($candidate in $profiles) {
    if (-not (Test-Path -LiteralPath $candidate.PackagePath)) {
        continue
    }
    $zip = [IO.Compression.ZipFile]::OpenRead($candidate.PackagePath)
    try {
        $entry = $zip.GetEntry($candidate.EntryPath)
        if (-not $entry) {
            continue
        }
        $stream = $entry.Open()
        $memory = New-Object IO.MemoryStream
        try {
            $stream.CopyTo($memory)
            $sourceBytes = $memory.ToArray()
        }
        finally {
            $memory.Dispose()
            $stream.Dispose()
        }
    }
    finally {
        $zip.Dispose()
    }
    $profile = $candidate
    break
}
if (-not $profile) {
    throw 'Native hangar bundle is missing from both the 2.4.1.0 and 2.4.0.x client package layouts.'
}

$sha = [Security.Cryptography.SHA256]::Create()
try {
    $sourceHash = (($sha.ComputeHash($sourceBytes) | ForEach-Object { $_.ToString('X2') }) -join '')
}
finally {
    $sha.Dispose()
}
if ($sourceHash -notin $profile.SupportedHashes) {
    throw "Unsupported native hangar bundle $sourceHash for client layout $($profile.Name); supported hashes: $($profile.SupportedHashes -join ', ')"
}

$source = [Text.Encoding]::UTF8.GetString($sourceBytes)
if ($profile.Name -eq '2.4.1.0') {
    $replacements = @(
        @(
            'r={...e.primitives(["defaultFilters"])},',
            'r={...e.primitives(["defaultFilters","hccCarouselAuto","hccSortJson"])},'
        ),
        @(
            'o={...e.primitives(["carouselRowCount"]),filters:rn.box(n,{deep:!1}),searchName:rn.box(s?.[0]??""),nations:e.arrayClone("nationsOrder")};',
            'o={...e.primitives(["carouselRowCount"]),hccCarouselAuto:r.hccCarouselAuto,hccSortJson:r.hccSortJson,filters:rn.box(n,{deep:!1}),searchName:rn.box(s?.[0]??""),nations:e.arrayClone("nationsOrder")};'
        ),
        @(
            'm=os.primitive(()=>{const t=[...c.getAll()],a=e.requires.filters.model.computes.nationToIndex();return t.sort((e,t)=>Mr(a,Ar,e,t)),t});',
            'm=os.primitive(()=>{const t=[...c.getAll()],nationIndex=e.requires.filters.model.computes.nationToIndex(),hcc=(()=>{try{return JSON.parse(e.requires.filters.model.hccSortJson.get()||"{}")}catch(e){return{}}})(),values=hcc.values||{},allowed=new Set((hcc.allowed||[]).map(e=>String(e)));return hcc.filtered&&t.splice(0,t.length,...t.filter(e=>allowed.has(String(e.id))||allowed.has(String(e.inventoryId)))),t.sort((e,t)=>{const a=values[String(e.id)]||values[e.id]||values[String(e.inventoryId)]||values[e.inventoryId]||[],s=values[String(t.id)]||values[t.id]||values[String(t.inventoryId)]||values[t.inventoryId]||[];for(let e=0;e<Math.max(a.length,s.length);e++){const t=Number(a[e]??0),n=Number(s[e]??0);if(t!==n)return t<n?-1:1}return Mr(nationIndex,Ar,e,t)}),t});'
        ),
        @(
            'i=(n?l(n.list):m()).filter(a=>!1!==r.has(a.id)&&(!!kr(t,a,e.requires.statistic.model.get(a.id))&&Sr(s,a)));st(()=>a.set(i))',
            'i=(n?l(n.list):m()).filter(a=>!1!==r.has(a.id)&&(!!kr(t,a,e.requires.statistic.model.get(a.id))&&Sr(s,a)));const hcc=(()=>{try{return JSON.parse(e.requires.filters.model.hccSortJson.get()||"{}")}catch(e){return{}}})(),hccValues=hcc.values||{},hccAllowed=new Set((hcc.allowed||[]).map(e=>String(e)));hcc.filtered&&i.splice(0,i.length,...i.filter(e=>hccAllowed.has(String(e.id))||hccAllowed.has(String(e.inventoryId)))),i.sort((e,t)=>{const a=hccValues[String(e.id)]||hccValues[e.id]||hccValues[String(e.inventoryId)]||hccValues[e.inventoryId]||[],s=hccValues[String(t.id)]||hccValues[t.id]||hccValues[String(t.inventoryId)]||hccValues[t.inventoryId]||[],n=Math.max(a.length,s.length);for(let e=0;e<n;e++){const t=Number(a[e]??0),n=Number(s[e]??0);if(t!==n)return t<n?-1:1}return 0}),st(()=>a.set(i))'
        ),
        @(
            'r=Dr().model.carouselRowCount.get(),i=n.model.prebattleModeActive(),o=n.model.telecomRentStatus.get(),l=n.model.current.ids(),',
            'i=n.model.prebattleModeActive(),o=n.model.telecomRentStatus.get(),l=n.model.current.ids(),r=Dr().model.hccCarouselAuto.get()?(l.length<=8?1:l.length<=16?2:l.length<=24?3:4):Dr().model.carouselRowCount.get(),'
        ),
        @(
            'carouselTypeChange:a.createCallback(e=>({rowCount:e}),"onCarouselTypeChange")',
            'carouselTypeChange:a.createCallback(e=>"object"==typeof e?e:{rowCount:e,hccAuto:!1},"onCarouselTypeChange")'
        ),
        @(
            'onClick:function(){const e=1===a?2:1;t.controls.carouselTypeChange(e)}',
            'onClick:function(){const e=a>=4?1:a+1;t.controls.carouselTypeChange(e)}'
        ),
        @(
            '2===a&&Bb.carouselIcon__active',
            '1<a&&Bb.carouselIcon__active'
        ),
        @(
            'return qs(2===e?t.double:t.single)',
            'return qs(1<e?t.double:t.single)'
        ),
        @(
            'n(2!==t?{visibleSlots:Math.ceil(s/a),cardWidth:a,carouselRows:t}:{visibleSlots:Math.ceil(s/a*t),cardWidth:a,carouselRows:t})',
            'n(1===t?{visibleSlots:Math.ceil(s/a),cardWidth:a,carouselRows:t}:{visibleSlots:Math.ceil(s/a*t),cardWidth:a,carouselRows:t})'
        ),
        @(
            'b=function(e){return(0,Tr.useMemo)(()=>{const t=[];for(let a=0;a<e.length;a+=2)t.push(e.slice(a,a+2));return 1===t.at(-1)?.length&&t.at(-1)?.push(Lx),t},[e])}(v);',
            'b=function(e){return(0,Tr.useMemo)(()=>{const t=[];for(let a=0;a<e.length;a+=_)t.push(e.slice(a,a+_));const n=t.at(-1);if(n)for(;n.length<_;)n.push(Lx);return t},[e,_])}(v);'
        ),
        @(
            'function(e,t,a,s,n){const r=2===s;function i(s)',
            'function(e,t,a,s,n){const r=1<s;function i(s)'
        ),
        @(
            'totalElements:2===_?b.length:v.length',
            'totalElements:1<_?b.length:v.length'
        ),
        @(
            'return 2===_?',
            'return 1<_?'
        ),
        @(
            'classNames:{base:ta(iy,x&&oy),element:ta(ly,t&&cy)}',
            'classNames:{base:ta(iy,x&&oy),element:ta(ly,t&&cy,3===_&&"hcc-native-carousel--3",4===_&&"hcc-native-carousel--4")}'
        ),
        @(
            'className:ta(Vq,2===s&&$q)',
            'className:ta(Vq,2===s&&$q,3===s&&"hcc-native-carousel-page--3",4===s&&"hcc-native-carousel-page--4")'
        )
    )
}
else {
    $replacements = @(
    @(
        'r={...t.primitives(["defaultFilters"])},',
        'r={...t.primitives(["defaultFilters","hccCarouselAuto","hccSortJson"])},'
    ),
    @(
        'l={...t.primitives(["carouselRowCount"]),filters:e.box(i,{deep:!1}),searchName:e.box(n?.[0]??""),nations:t.arrayClone("nationsOrder")};',
        'l={...t.primitives(["carouselRowCount"]),hccCarouselAuto:r.hccCarouselAuto,hccSortJson:r.hccSortJson,filters:e.box(i,{deep:!1}),searchName:e.box(n?.[0]??""),nations:t.arrayClone("nationsOrder")};'
    ),
    @(
        'i=ir(),r=qi().model.carouselRowCount.get(),c=i.model.prebattleModeActive(),d=i.model.telecomRentStatus.get(),u=i.model.current.ids(),',
        'i=ir(),c=i.model.prebattleModeActive(),d=i.model.telecomRentStatus.get(),u=i.model.current.ids(),r=qi().model.hccCarouselAuto.get()?(u.length<=8?1:u.length<=16?2:u.length<=24?3:4):qi().model.carouselRowCount.get(),'
    ),
    @(
        'const e=Re(),t=qi(),a=ir().model.selectedVehicle(),s=t.model.carouselRowCount.get(),i=void 0===a,',
        'const e=Re(),t=qi(),a=ir().model.selectedVehicle(),s=t.model.hccCarouselAuto.get()?(ir().model.current.amount()<=8?1:ir().model.current.amount()<=16?2:ir().model.current.amount()<=24?3:4):t.model.carouselRowCount.get(),i=void 0===a,'
    ),
    @(
        'h=q.primitive(()=>{const e=[...m.getAll()],t=a.requires.filters.model.computes.nationToIndex();return e.sort((e,a)=>Hi(t,Wi,e,a)),e});',
        'h=q.primitive(()=>{const e=[...m.getAll()],t=a.requires.filters.model.computes.nationToIndex(),s=(()=>{try{return JSON.parse(a.requires.filters.model.hccSortJson.get()||"{}")}catch(e){return{}}})(),n=s.values||{},i=new Set((s.allowed||[]).map(e=>String(e)));return s.filtered&&e.splice(0,e.length,...e.filter(e=>i.has(String(e.id))||i.has(String(e.inventoryId)))),e.sort((e,a)=>{const t=n[String(e.id)]||n[e.id]||[],s=n[String(a.id)]||n[a.id]||[];for(let e=0;e<t.length;e++){const a=Number(t[e]??0),n=Number(s[e]??0);if(a!==n)return a<n?-1:1}return Hi(t,Wi,e,a)}),e});'
    ),
    @(
        'o=(s?u(s.list):h()).filter(s=>!1!==r.has(s.id)&&(!!Ri(e,s,a.requires.statistic.model.get(s.id))&&Vi(t,s)));i(()=>n.set(o))',
        'o=(s?u(s.list):h()).filter(s=>!1!==r.has(s.id)&&(!!Ri(e,s,a.requires.statistic.model.get(s.id))&&Vi(t,s)));const hcc=(()=>{try{return JSON.parse(a.requires.filters.model.hccSortJson.get()||"{}")}catch(e){return{}}})(),hccValues=hcc.values||{},hccAllowed=new Set((hcc.allowed||[]).map(e=>String(e)));hcc.filtered&&o.splice(0,o.length,...o.filter(e=>hccAllowed.has(String(e.id))||hccAllowed.has(String(e.inventoryId)))),o.sort((e,t)=>{const a=hccValues[String(e.id)]||hccValues[e.id]||hccValues[String(e.inventoryId)]||hccValues[e.inventoryId]||[],s=hccValues[String(t.id)]||hccValues[t.id]||hccValues[String(e.inventoryId)]||hccValues[e.inventoryId]||[],n=Math.max(a.length,s.length);for(let e=0;e<n;e++){const t=Number(a[e]??0),n=Number(s[e]??0);if(t!==n)return t<n?-1:1}return 0}),i(()=>n.set(o))'
    ),
    @(
        'carouselTypeChange:n.createCallback(e=>({rowCount:e}),"onCarouselTypeChange")',
        'carouselTypeChange:n.createCallback(e=>"object"==typeof e?e:{rowCount:e,hccAuto:!1},"onCarouselTypeChange")'
    ),
    @(
        'onClick:function(){const e=1===a?2:1;t.controls.carouselTypeChange(e)},children:o.jsx(Le,{className:l(ax.carouselIcon,2===a&&ax.carouselIcon__active),path:"hangar.filter.carousel_selector"})',
        'onClick:function(){const e=a>=4?1:a+1;t.controls.carouselTypeChange(e)},children:o.jsx(Le,{className:l(ax.carouselIcon,1<a&&ax.carouselIcon__active),path:"hangar.filter.carousel_selector"})'
    ),
    @(
        'return jt(2===e?t.double:t.single)',
        'return jt(1<e?t.double:t.single)'
    ),
    @(
        's&&i(2!==t?{visibleSlots:Math.ceil(s/a),cardWidth:a,carouselRows:t}:{visibleSlots:Math.ceil(s/a*t),cardWidth:a,carouselRows:t})',
        's&&i(1===t?{visibleSlots:Math.ceil(s/a),cardWidth:a,carouselRows:t}:{visibleSlots:Math.ceil(s/a*t),cardWidth:a,carouselRows:t})'
    ),
    @(
        'N=(j=w,n.useMemo(()=>{const e=[];for(let t=0;t<j.length;t+=2)e.push(j.slice(t,t+2));return 1===e.at(-1)?.length&&e.at(-1)?.push(Yx),e},[j]));var j;',
        'N=(j=w,n.useMemo(()=>{const e=[];for(let t=0;t<j.length;t+=v)e.push(j.slice(t,t+v));const a=e.at(-1);if(a)for(;a.length<v;)a.push(Yx);return e},[j,v]));var j;'
    ),
    @(
        'function(e,t,a,s,n){const i=2===s;function r(s)',
        'function(e,t,a,s,n){const i=1<s;function r(s)'
    ),
    @(
        'totalElements:2===v?N.length:w.length',
        'totalElements:1<v?N.length:w.length'
    ),
    @(
        'return 2===v?',
        'return 1<v?'
    ),
    @(
        'classNames:{base:l(jy,I&&Iy),element:l(ky,t&&Sy)}',
        'classNames:{base:l(jy,I&&Iy),element:l(ky,t&&Sy,3===v&&"hcc-native-carousel--3",4===v&&"hcc-native-carousel--4")}'
    ),
    @(
        'className:l(rW,2===s&&oW)',
        'className:l(rW,1<s&&oW,3===s&&"hcc-native-carousel-page--3",4===s&&"hcc-native-carousel-page--4")'
    )
    )
}

if ($sourceHash -in @('81BA2BAF167F428204E161E6CC058D657D60CA048CBE687641C6910F4F286250', 'C0B7F2581C60D1E0E0344ED9BE286B11259A6A9652340B793E86BD18CD0D7AF0', 'D75F3FC38CD6310805B424136D497F61871E06B2C3781181CD9E032076594FC7')) {
    # Rebuilt minifier layout shared by the 2.4.2.0 and 2.4.2.2 bundles.
    $replacements = @(
        @(
            'r={...e.primitives(["defaultFilters"])},',
            'r={...e.primitives(["defaultFilters","hccCarouselAuto","hccSortJson"])},'
        ),
        @(
            'o={...e.primitives(["carouselRowCount"]),filters:u.box(n,{deep:!1}),searchName:u.box(s?.[0]??""),nations:e.arrayClone("nationsOrder")};',
            'o={...e.primitives(["carouselRowCount"]),hccCarouselAuto:r.hccCarouselAuto,hccSortJson:r.hccSortJson,filters:u.box(n,{deep:!1}),searchName:u.box(s?.[0]??""),nations:e.arrayClone("nationsOrder")};'
        ),
        @(
            'p=ls.primitive(()=>{const t=[...c.getAll()],a=e.requires.filters.model.computes.nationToIndex();return t.sort((e,t)=>Lr(a,Br,e,t)),t});',
            'p=ls.primitive(()=>{const t=[...c.getAll()],nationIndex=e.requires.filters.model.computes.nationToIndex(),hcc=(()=>{try{return JSON.parse(e.requires.filters.model.hccSortJson.get()||"{}")}catch(e){return{}}})(),values=hcc.values||{},allowed=new Set((hcc.allowed||[]).map(e=>String(e)));return hcc.filtered&&t.splice(0,t.length,...t.filter(e=>allowed.has(String(e.id))||allowed.has(String(e.inventoryId)))),t.sort((e,t)=>{const a=values[String(e.id)]||values[e.id]||values[String(e.inventoryId)]||values[e.inventoryId]||[],s=values[String(t.id)]||values[t.id]||values[String(t.inventoryId)]||values[t.inventoryId]||[];for(let e=0;e<Math.max(a.length,s.length);e++){const t=Number(a[e]??0),n=Number(s[e]??0);if(t!==n)return t<n?-1:1}return Lr(nationIndex,Br,e,t)}),t});'
        ),
        @(
            'i=(n?l(n.list):p()).filter(a=>!1!==r.has(a.id)&&(!!Sr(t,a,e.requires.statistic.model.get(a.id))&&Pr(s,a)));z(()=>a.set(i))',
            'i=(n?l(n.list):p()).filter(a=>!1!==r.has(a.id)&&(!!Sr(t,a,e.requires.statistic.model.get(a.id))&&Pr(s,a)));const hcc=(()=>{try{return JSON.parse(e.requires.filters.model.hccSortJson.get()||"{}")}catch(e){return{}}})(),hccValues=hcc.values||{},hccAllowed=new Set((hcc.allowed||[]).map(e=>String(e)));hcc.filtered&&i.splice(0,i.length,...i.filter(e=>hccAllowed.has(String(e.id))||hccAllowed.has(String(e.inventoryId)))),i.sort((e,t)=>{const a=hccValues[String(e.id)]||hccValues[e.id]||hccValues[String(e.inventoryId)]||hccValues[e.inventoryId]||[],s=hccValues[String(t.id)]||hccValues[t.id]||hccValues[String(t.inventoryId)]||hccValues[t.inventoryId]||[],n=Math.max(a.length,s.length);for(let e=0;e<n;e++){const t=Number(a[e]??0),n=Number(s[e]??0);if(t!==n)return t<n?-1:1}return 0}),z(()=>a.set(i))'
        ),
        @(
            'r=Tr().model.carouselRowCount.get(),i=n.model.prebattleModeActive(),o=n.model.telecomRentStatus.get(),l=n.model.current.ids(),',
            'i=n.model.prebattleModeActive(),o=n.model.telecomRentStatus.get(),l=n.model.current.ids(),r=Tr().model.hccCarouselAuto.get()?(l.length<=8?1:l.length<=16?2:l.length<=24?3:4):Tr().model.carouselRowCount.get(),'
        ),
        @(
            'carouselTypeChange:a.createCallback(e=>({rowCount:e}),"onCarouselTypeChange")',
            'carouselTypeChange:a.createCallback(e=>"object"==typeof e?e:{rowCount:e,hccAuto:!1},"onCarouselTypeChange")'
        ),
        @(
            'onClick:function(){const e=1===a?2:1;t.controls.carouselTypeChange(e)}',
            'onClick:function(){const e=a>=4?1:a+1;t.controls.carouselTypeChange(e)}'
        ),
        @(
            '2===a&&Rb.carouselIcon__active',
            '1<a&&Rb.carouselIcon__active'
        ),
        @(
            'return Ze(2===e?t.double:t.single)',
            'return Ze(1<e?t.double:t.single)'
        ),
        @(
            'n(2!==t?{visibleSlots:Math.ceil(s/a),cardWidth:a,carouselRows:t}:{visibleSlots:Math.ceil(s/a*t),cardWidth:a,carouselRows:t})',
            'n(1===t?{visibleSlots:Math.ceil(s/a),cardWidth:a,carouselRows:t}:{visibleSlots:Math.ceil(s/a*t),cardWidth:a,carouselRows:t})'
        ),
        @(
            'b=function(e){return(0,Ar.useMemo)(()=>{const t=[];for(let a=0;a<e.length;a+=2)t.push(e.slice(a,a+2));return 1===t.at(-1)?.length&&t.at(-1)?.push(Tx),t},[e])}(v);',
            'b=function(e){return(0,Ar.useMemo)(()=>{const t=[];for(let a=0;a<e.length;a+=_)t.push(e.slice(a,a+_));const n=t.at(-1);if(n)for(;n.length<_;)n.push(Tx);return t},[e,_])}(v);'
        ),
        @(
            'function(e,t,a,s,n){const r=2===s;function i(s)',
            'function(e,t,a,s,n){const r=1<s;function i(s)'
        ),
        @(
            'totalElements:2===_?b.length:v.length',
            'totalElements:1<_?b.length:v.length'
        ),
        @(
            'return 2===_?',
            'return 1<_?'
        ),
        @(
            'classNames:{base:Ps(ly,x&&cy),element:Ps(dy,t&&uy)}',
            'classNames:{base:Ps(ly,x&&cy),element:Ps(dy,t&&uy,3===_&&"hcc-native-carousel--3",4===_&&"hcc-native-carousel--4")}'
        ),
        @(
            'className:Ps(zq,2===s&&Hq)',
            'className:Ps(zq,2===s&&Hq,3===s&&"hcc-native-carousel-page--3",4===s&&"hcc-native-carousel-page--4")'
        )
    )
}
if ($sourceHash -in @('C0B7F2581C60D1E0E0344ED9BE286B11259A6A9652340B793E86BD18CD0D7AF0', 'D75F3FC38CD6310805B424136D497F61871E06B2C3781181CD9E032076594FC7')) {
    $renames = @(
        @('Lr(a,Br', 'Dr(a,Rr'),
        @('Lr(nationIndex,Br', 'Dr(nationIndex,Rr'),
        @('Sr(t,a,', 'Pr(t,a,'),
        @('Pr(s,a)', 'Er(s,a)'),
        @('Tr().model', 'Ar().model'),
        @('Rb.carouselIcon__active', 'zb.carouselIcon__active'),
        @('Ar.useMemo', 'Br.useMemo'),
        @('push(Tx)', 'push(Rx)'),
        @('Ps(ly,x&&cy)', 'Ps(uy,x&&my)'),
        @('Ps(dy,t&&uy', 'Ps(py,t&&_y'),
        @('Ps(zq,2===s&&Hq', 'Ps(Hq,2===s&&qq')
    )
    foreach ($replacement in $replacements) {
        foreach ($rename in $renames) {
            $replacement[0] = $replacement[0].Replace($rename[0], $rename[1])
            $replacement[1] = $replacement[1].Replace($rename[0], $rename[1])
        }
    }
}
if ($sourceHash -eq 'D75F3FC38CD6310805B424136D497F61871E06B2C3781181CD9E032076594FC7') {
    # The 2.4.2.2 rebuild changed these anchors while retaining the same HCC behavior.
    $replacements[2] = @(
        'h=cs.shallow(()=>{const t=e.filters.model.computes.nationToIndex();return es(e.myVehicles.model.getAll(),(e,a)=>Dr(t,Rr,e,a))})',
        'h=cs.shallow(()=>{const nationIndex=e.filters.model.computes.nationToIndex(),hcc=(()=>{try{return JSON.parse(e.filters.model.hccSortJson.get()||"{}")}catch(e){return{}}})(),values=hcc.values||{},allowed=new Set((hcc.allowed||[]).map(e=>String(e)));return es(e.myVehicles.model.getAll().filter(e=>!hcc.filtered||allowed.has(String(e.id))||allowed.has(String(e.inventoryId))),(e,a)=>{const t=values[String(e.id)]||values[e.id]||values[String(e.inventoryId)]||values[e.inventoryId]||[],s=values[String(a.id)]||values[a.id]||values[String(a.inventoryId)]||values[a.inventoryId]||[];for(let e=0;e<Math.max(t.length,s.length);e++){const a=Number(t[e]??0),n=Number(s[e]??0);if(a!==n)return a<n?-1:1}return Dr(nationIndex,Rr,e,a)})})'
    )
    $replacements[3] = @(
        'i=(n?l(n.list):p()).filter(a=>!1!==r.has(a.id)&&(!!Pr(t,a,e.requires.statistic.model.get(a.id))&&Er(s,a)));H(()=>a.set(i))',
        'i=(n?l(n.list):p()).filter(a=>!1!==r.has(a.id)&&(!!Pr(t,a,e.requires.statistic.model.get(a.id))&&Er(s,a)));const hcc=(()=>{try{return JSON.parse(e.requires.filters.model.hccSortJson.get()||"{}")}catch(e){return{}}})(),hccValues=hcc.values||{},hccAllowed=new Set((hcc.allowed||[]).map(e=>String(e)));hcc.filtered&&i.splice(0,i.length,...i.filter(e=>hccAllowed.has(String(e.id))||hccAllowed.has(String(e.inventoryId)))),i.sort((e,t)=>{const a=hccValues[String(e.id)]||hccValues[e.id]||hccValues[String(e.inventoryId)]||hccValues[e.inventoryId]||[],s=hccValues[String(t.id)]||hccValues[t.id]||hccValues[String(t.inventoryId)]||hccValues[t.inventoryId]||[],n=Math.max(a.length,s.length);for(let e=0;e<n;e++){const t=Number(a[e]??0),n=Number(s[e]??0);if(t!==n)return t<n?-1:1}return 0}),H(()=>a.set(i))'
    )
    $replacements[14] = @(
        'classNames:{base:Es(uy,x&&my),element:Es(py,t&&_y)}',
        'classNames:{base:Es(uy,x&&my),element:Es(py,t&&_y,3===_&&"hcc-native-carousel--3",4===_&&"hcc-native-carousel--4")}'
    )
    $replacements[15] = @(
        'className:Es(Hq,2===s&&qq)',
        'className:Es(Hq,2===s&&qq,3===s&&"hcc-native-carousel-page--3",4===s&&"hcc-native-carousel-page--4")'
    )
}
foreach ($replacement in $replacements) {
    $from = $replacement[0]
    $to = $replacement[1]
    $count = ([regex]::Matches($source, [regex]::Escape($from))).Count
    if ($count -ne 1) {
        throw "Expected one native carousel patch point, found $count for: $from"
    }
    $source = $source.Replace($from, $to)
}

$directory = Split-Path -Parent $OutputPath
New-Item -ItemType Directory -Force -Path $directory | Out-Null
[IO.File]::WriteAllText($OutputPath, $source, (New-Object Text.UTF8Encoding($false)))
Write-Output "Patched native carousel bundle: $OutputPath"
