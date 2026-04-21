ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32749").setExtent([540801.825609, 9182769.456496, 549348.481854, 9189000.745867]);
var wms_layers = [];


        var lyr_OpenTopoMap_0 = new ol.layer.Tile({
            'title': 'OpenTopoMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">Kartendaten: © OpenStreetMap-Mitwirkende, SRTM | Kartendarstellung: © OpenTopoMap (CC-BY-SA)</a>',
                url: 'https://a.tile.opentopomap.org/{z}/{x}/{y}.png'
            })
        });
var format_62_1 = new ol.format.GeoJSON();
var features_62_1 = format_62_1.readFeatures(json_62_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_62_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_62_1.addFeatures(features_62_1);
var lyr_62_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_62_1, 
                style: style_62_1,
                popuplayertitle: '62',
                interactive: true,
                title: '<img src="styles/legend/62_1.png" /> 62'
            });
var format_63_2 = new ol.format.GeoJSON();
var features_63_2 = format_63_2.readFeatures(json_63_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_63_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_63_2.addFeatures(features_63_2);
var lyr_63_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_63_2, 
                style: style_63_2,
                popuplayertitle: '63',
                interactive: true,
                title: '<img src="styles/legend/63_2.png" /> 63'
            });
var format_66_3 = new ol.format.GeoJSON();
var features_66_3 = format_66_3.readFeatures(json_66_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_66_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_66_3.addFeatures(features_66_3);
var lyr_66_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_66_3, 
                style: style_66_3,
                popuplayertitle: '66',
                interactive: true,
                title: '<img src="styles/legend/66_3.png" /> 66'
            });
var format_76_4 = new ol.format.GeoJSON();
var features_76_4 = format_76_4.readFeatures(json_76_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_76_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_76_4.addFeatures(features_76_4);
var lyr_76_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_76_4, 
                style: style_76_4,
                popuplayertitle: '76',
                interactive: true,
                title: '<img src="styles/legend/76_4.png" /> 76'
            });
var format_82_5 = new ol.format.GeoJSON();
var features_82_5 = format_82_5.readFeatures(json_82_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_82_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_82_5.addFeatures(features_82_5);
var lyr_82_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_82_5, 
                style: style_82_5,
                popuplayertitle: '82',
                interactive: true,
                title: '<img src="styles/legend/82_5.png" /> 82'
            });
var format_83_6 = new ol.format.GeoJSON();
var features_83_6 = format_83_6.readFeatures(json_83_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_83_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_83_6.addFeatures(features_83_6);
var lyr_83_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_83_6, 
                style: style_83_6,
                popuplayertitle: '83',
                interactive: true,
                title: '<img src="styles/legend/83_6.png" /> 83'
            });
var format_85_7 = new ol.format.GeoJSON();
var features_85_7 = format_85_7.readFeatures(json_85_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_85_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_85_7.addFeatures(features_85_7);
var lyr_85_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_85_7, 
                style: style_85_7,
                popuplayertitle: '85',
                interactive: true,
                title: '<img src="styles/legend/85_7.png" /> 85'
            });
var format_89_8 = new ol.format.GeoJSON();
var features_89_8 = format_89_8.readFeatures(json_89_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_89_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_89_8.addFeatures(features_89_8);
var lyr_89_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_89_8, 
                style: style_89_8,
                popuplayertitle: '89',
                interactive: true,
                title: '<img src="styles/legend/89_8.png" /> 89'
            });
var format_115_9 = new ol.format.GeoJSON();
var features_115_9 = format_115_9.readFeatures(json_115_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_115_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_115_9.addFeatures(features_115_9);
var lyr_115_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_115_9, 
                style: style_115_9,
                popuplayertitle: '115',
                interactive: true,
                title: '<img src="styles/legend/115_9.png" /> 115'
            });
var format_117_10 = new ol.format.GeoJSON();
var features_117_10 = format_117_10.readFeatures(json_117_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_117_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_117_10.addFeatures(features_117_10);
var lyr_117_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_117_10, 
                style: style_117_10,
                popuplayertitle: '117',
                interactive: true,
                title: '<img src="styles/legend/117_10.png" /> 117'
            });
var format_90_11 = new ol.format.GeoJSON();
var features_90_11 = format_90_11.readFeatures(json_90_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_90_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_90_11.addFeatures(features_90_11);
var lyr_90_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_90_11, 
                style: style_90_11,
                popuplayertitle: '90',
                interactive: true,
                title: '<img src="styles/legend/90_11.png" /> 90'
            });
var format_91_12 = new ol.format.GeoJSON();
var features_91_12 = format_91_12.readFeatures(json_91_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_91_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_91_12.addFeatures(features_91_12);
var lyr_91_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_91_12, 
                style: style_91_12,
                popuplayertitle: '91',
                interactive: true,
                title: '<img src="styles/legend/91_12.png" /> 91'
            });
var format_Layers_84_13 = new ol.format.GeoJSON();
var features_Layers_84_13 = format_Layers_84_13.readFeatures(json_Layers_84_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_Layers_84_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Layers_84_13.addFeatures(features_Layers_84_13);
var lyr_Layers_84_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Layers_84_13, 
                style: style_Layers_84_13,
                popuplayertitle: 'Layers_84',
                interactive: true,
                title: 'Layers_84'
            });
var format_84_14 = new ol.format.GeoJSON();
var features_84_14 = format_84_14.readFeatures(json_84_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_84_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_84_14.addFeatures(features_84_14);
var lyr_84_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_84_14, 
                style: style_84_14,
                popuplayertitle: '84',
                interactive: true,
                title: '<img src="styles/legend/84_14.png" /> 84'
            });
var format_TitikTanam90_15 = new ol.format.GeoJSON();
var features_TitikTanam90_15 = format_TitikTanam90_15.readFeatures(json_TitikTanam90_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_TitikTanam90_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TitikTanam90_15.addFeatures(features_TitikTanam90_15);
var lyr_TitikTanam90_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TitikTanam90_15, 
                style: style_TitikTanam90_15,
                popuplayertitle: 'Titik Tanam 90',
                interactive: true,
                title: '<img src="styles/legend/TitikTanam90_15.png" /> Titik Tanam 90'
            });
var format_TitikTanam91_16 = new ol.format.GeoJSON();
var features_TitikTanam91_16 = format_TitikTanam91_16.readFeatures(json_TitikTanam91_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_TitikTanam91_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TitikTanam91_16.addFeatures(features_TitikTanam91_16);
var lyr_TitikTanam91_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TitikTanam91_16, 
                style: style_TitikTanam91_16,
                popuplayertitle: 'Titik Tanam 91',
                interactive: true,
                title: '<img src="styles/legend/TitikTanam91_16.png" /> Titik Tanam 91'
            });

lyr_OpenTopoMap_0.setVisible(true);lyr_62_1.setVisible(true);lyr_63_2.setVisible(true);lyr_66_3.setVisible(true);lyr_76_4.setVisible(true);lyr_82_5.setVisible(true);lyr_83_6.setVisible(true);lyr_85_7.setVisible(true);lyr_89_8.setVisible(true);lyr_115_9.setVisible(true);lyr_117_10.setVisible(true);lyr_90_11.setVisible(true);lyr_91_12.setVisible(true);lyr_Layers_84_13.setVisible(true);lyr_84_14.setVisible(true);lyr_TitikTanam90_15.setVisible(true);lyr_TitikTanam91_16.setVisible(true);
var layersList = [lyr_OpenTopoMap_0,lyr_62_1,lyr_63_2,lyr_66_3,lyr_76_4,lyr_82_5,lyr_83_6,lyr_85_7,lyr_89_8,lyr_115_9,lyr_117_10,lyr_90_11,lyr_91_12,lyr_Layers_84_13,lyr_84_14,lyr_TitikTanam90_15,lyr_TitikTanam91_16];
lyr_62_1.set('fieldAliases', {'FID': 'FID', });
lyr_63_2.set('fieldAliases', {'FID': 'FID', });
lyr_66_3.set('fieldAliases', {'FID': 'FID', });
lyr_76_4.set('fieldAliases', {'FID': 'FID', });
lyr_82_5.set('fieldAliases', {'FID': 'FID', });
lyr_83_6.set('fieldAliases', {'FID': 'FID', });
lyr_85_7.set('fieldAliases', {'FID': 'FID', });
lyr_89_8.set('fieldAliases', {'FID': 'FID', });
lyr_115_9.set('fieldAliases', {'FID': 'FID', });
lyr_117_10.set('fieldAliases', {'FID': 'FID', });
lyr_90_11.set('fieldAliases', {'FID': 'FID', });
lyr_91_12.set('fieldAliases', {'FID': 'FID', });
lyr_Layers_84_13.set('fieldAliases', {});
lyr_84_14.set('fieldAliases', {'FID': 'FID', });
lyr_TitikTanam90_15.set('fieldAliases', {'FID': 'FID', });
lyr_TitikTanam91_16.set('fieldAliases', {'FID': 'FID', });
lyr_62_1.set('fieldImages', {'FID': '', });
lyr_63_2.set('fieldImages', {'FID': '', });
lyr_66_3.set('fieldImages', {'FID': '', });
lyr_76_4.set('fieldImages', {'FID': '', });
lyr_82_5.set('fieldImages', {'FID': '', });
lyr_83_6.set('fieldImages', {'FID': '', });
lyr_85_7.set('fieldImages', {'FID': '', });
lyr_89_8.set('fieldImages', {'FID': '', });
lyr_115_9.set('fieldImages', {'FID': '', });
lyr_117_10.set('fieldImages', {'FID': '', });
lyr_90_11.set('fieldImages', {'FID': '', });
lyr_91_12.set('fieldImages', {'FID': '', });
lyr_Layers_84_13.set('fieldImages', {});
lyr_84_14.set('fieldImages', {'FID': '', });
lyr_TitikTanam90_15.set('fieldImages', {'FID': '', });
lyr_TitikTanam91_16.set('fieldImages', {'FID': '', });
lyr_62_1.set('fieldLabels', {'FID': 'no label', });
lyr_63_2.set('fieldLabels', {'FID': 'no label', });
lyr_66_3.set('fieldLabels', {'FID': 'no label', });
lyr_76_4.set('fieldLabels', {'FID': 'no label', });
lyr_82_5.set('fieldLabels', {'FID': 'no label', });
lyr_83_6.set('fieldLabels', {'FID': 'no label', });
lyr_85_7.set('fieldLabels', {'FID': 'no label', });
lyr_89_8.set('fieldLabels', {'FID': 'no label', });
lyr_115_9.set('fieldLabels', {'FID': 'no label', });
lyr_117_10.set('fieldLabels', {'FID': 'no label', });
lyr_90_11.set('fieldLabels', {'FID': 'no label', });
lyr_91_12.set('fieldLabels', {'FID': 'no label', });
lyr_Layers_84_13.set('fieldLabels', {});
lyr_84_14.set('fieldLabels', {'FID': 'no label', });
lyr_TitikTanam90_15.set('fieldLabels', {'FID': 'no label', });
lyr_TitikTanam91_16.set('fieldLabels', {'FID': 'no label', });
lyr_TitikTanam91_16.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});