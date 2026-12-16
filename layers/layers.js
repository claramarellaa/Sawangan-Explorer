var wms_layers = [];


        var lyr_ESRI_0 = new ol.layer.Tile({
            'title': 'ESRI',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_ESRIGraylight_1 = new ol.layer.Tile({
            'title': 'ESRI Gray (light)',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_KecamatanSawangan_2 = new ol.format.GeoJSON();
var features_KecamatanSawangan_2 = format_KecamatanSawangan_2.readFeatures(json_KecamatanSawangan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KecamatanSawangan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KecamatanSawangan_2.addFeatures(features_KecamatanSawangan_2);
var lyr_KecamatanSawangan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KecamatanSawangan_2, 
                style: style_KecamatanSawangan_2,
                popuplayertitle: 'Kecamatan Sawangan',
                interactive: true,
                title: '<img src="styles/legend/KecamatanSawangan_2.png" /> Kecamatan Sawangan'
            });
var format_KelasJalan_3 = new ol.format.GeoJSON();
var features_KelasJalan_3 = format_KelasJalan_3.readFeatures(json_KelasJalan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KelasJalan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KelasJalan_3.addFeatures(features_KelasJalan_3);
var lyr_KelasJalan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KelasJalan_3, 
                style: style_KelasJalan_3,
                popuplayertitle: 'Kelas Jalan',
                interactive: true,
    title: 'Kelas Jalan<br />\
    <img src="styles/legend/KelasJalan_3_0.png" /> Jalan Kolektor<br />\
    <img src="styles/legend/KelasJalan_3_1.png" /> Jalan Lokal<br />\
    <img src="styles/legend/KelasJalan_3_2.png" /> Jalan Lain<br />' });
var format_SaranaPrasarana_4 = new ol.format.GeoJSON();
var features_SaranaPrasarana_4 = format_SaranaPrasarana_4.readFeatures(json_SaranaPrasarana_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SaranaPrasarana_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SaranaPrasarana_4.addFeatures(features_SaranaPrasarana_4);
var lyr_SaranaPrasarana_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SaranaPrasarana_4, 
                style: style_SaranaPrasarana_4,
                popuplayertitle: 'Sarana & Prasarana',
                interactive: true,
    title: 'Sarana & Prasarana<br />\
    <img src="styles/legend/SaranaPrasarana_4_0.png" /> Kesehatan<br />\
    <img src="styles/legend/SaranaPrasarana_4_1.png" /> Pasar<br />\
    <img src="styles/legend/SaranaPrasarana_4_2.png" /> Pemerintahan<br />\
    <img src="styles/legend/SaranaPrasarana_4_3.png" /> Pendidikan<br />\
    <img src="styles/legend/SaranaPrasarana_4_4.png" /> Tempat Ibadah<br />\
    <img src="styles/legend/SaranaPrasarana_4_5.png" /> Tempat Wisata<br />' });

lyr_ESRI_0.setVisible(true);lyr_ESRIGraylight_1.setVisible(true);lyr_KecamatanSawangan_2.setVisible(true);lyr_KelasJalan_3.setVisible(true);lyr_SaranaPrasarana_4.setVisible(true);
var layersList = [lyr_ESRI_0,lyr_ESRIGraylight_1,lyr_KecamatanSawangan_2,lyr_KelasJalan_3,lyr_SaranaPrasarana_4];
lyr_KecamatanSawangan_2.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', });
lyr_KelasJalan_3.set('fieldAliases', {'NAMRJL': 'NAMRJL', 'KONRJL': 'KONRJL', 'MATRJL': 'MATRJL', 'FGSRJL': 'FGSRJL', 'UTKRJL': 'UTKRJL', 'TOLRJL': 'TOLRJL', 'WLYRJL': 'WLYRJL', 'AUTRJL': 'AUTRJL', 'KLSRJL': 'KLSRJL', 'SPCRJL': 'SPCRJL', 'JPARJL': 'JPARJL', 'ARHRJL': 'ARHRJL', 'STARJL': 'STARJL', 'KLLRJL': 'KLLRJL', 'MEDRJL': 'MEDRJL', 'LOCRJL': 'LOCRJL', 'JARRJL': 'JARRJL', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', });
lyr_SaranaPrasarana_4.set('fieldAliases', {'ID': 'ID', 'Nama': 'Nama', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Kategori': 'Kategori', 'Alamat': 'Alamat', });
lyr_KecamatanSawangan_2.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_KelasJalan_3.set('fieldImages', {'NAMRJL': 'TextEdit', 'KONRJL': 'TextEdit', 'MATRJL': 'TextEdit', 'FGSRJL': 'TextEdit', 'UTKRJL': 'TextEdit', 'TOLRJL': 'TextEdit', 'WLYRJL': 'TextEdit', 'AUTRJL': 'TextEdit', 'KLSRJL': 'TextEdit', 'SPCRJL': 'TextEdit', 'JPARJL': 'TextEdit', 'ARHRJL': 'TextEdit', 'STARJL': 'TextEdit', 'KLLRJL': 'TextEdit', 'MEDRJL': 'TextEdit', 'LOCRJL': 'TextEdit', 'JARRJL': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', });
lyr_SaranaPrasarana_4.set('fieldImages', {'ID': 'Range', 'Nama': 'TextEdit', 'Latitude': 'CheckBox', 'Longitude': 'TextEdit', 'Kategori': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_KecamatanSawangan_2.set('fieldLabels', {'KDPPUM': 'no label', 'NAMOBJ': 'inline label - visible with data', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'inline label - visible with data', 'WIADKC': 'no label', 'WADMKK': 'inline label - visible with data', 'WIADKK': 'no label', 'WADMPR': 'inline label - visible with data', 'WIADPR': 'no label', 'TIPADM': 'no label', 'SHAPE_Leng': 'inline label - visible with data', 'Shape_Le_1': 'inline label - visible with data', 'Shape_Area': 'no label', });
lyr_KelasJalan_3.set('fieldLabels', {'NAMRJL': 'no label', 'KONRJL': 'no label', 'MATRJL': 'no label', 'FGSRJL': 'no label', 'UTKRJL': 'no label', 'TOLRJL': 'no label', 'WLYRJL': 'no label', 'AUTRJL': 'no label', 'KLSRJL': 'no label', 'SPCRJL': 'no label', 'JPARJL': 'no label', 'ARHRJL': 'no label', 'STARJL': 'no label', 'KLLRJL': 'no label', 'MEDRJL': 'no label', 'LOCRJL': 'no label', 'JARRJL': 'no label', 'FCODE': 'no label', 'REMARK': 'inline label - visible with data', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'SHAPE_Leng': 'no label', 'Shape_Le_1': 'no label', });
lyr_SaranaPrasarana_4.set('fieldLabels', {'ID': 'inline label - visible with data', 'Nama': 'inline label - visible with data', 'Latitude': 'inline label - visible with data', 'Longitude': 'inline label - visible with data', 'Kategori': 'inline label - visible with data', 'Alamat': 'inline label - visible with data', });
lyr_SaranaPrasarana_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});