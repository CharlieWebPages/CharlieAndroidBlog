//funciona atraves de EventDelegations, puesto k al momento de cargarse este script, no existe en el DOM estos elementos.
$(document).ready(function(){
	respondToDropBoxSelections();
	//ahora tambien con EventDelegations, dispatcharemos los eventos de las imagenes.
	cargarTutorialCorrespondiente();
});

function respondToDropBoxSelections(){
	$("#main_info").on("click","#ta_android_framework", function() {
    	mostrarElementoEnFuncion(objFrameworkAndroid,true);
	});
	$("#main_info").on("click","#ta_librerias", function() {
    	mostrarElementoEnFuncion(objLibrerias,true);
	});
	$("#main_info").on("click","#ta_clasesusofrecuente", function() {
    	mostrarElementoEnFuncion(objClassesUtilities,true);
	});
	$("#main_info").on("click","#ta_hilos", function() {
    	mostrarElementoEnFuncion(objThreadClasses,true);
	});
	$("#main_info").on("click","#ta_snippets", function() {
    	mostrarElementoEnFuncion(objSnippets,true);
	});
	$("#main_info").on("click","#ta_todos", function() {
    	mostrarTodosLosElementos();
	});
}

function mostrarTodosLosElementos(){
	mostrarElementoEnFuncion(objFrameworkAndroid,false);
	mostrarElementoEnFuncion(objLibrerias,false);
	mostrarElementoEnFuncion(objClassesUtilities,false);
	mostrarElementoEnFuncion(objThreadClasses,false);
	mostrarElementoEnFuncion(objSnippets,false);
}

function mostrarElementoEnFuncion(object, limpiarTabla){
	if (limpiarTabla == true) $("#tabla_tutos tr:not(:first)").remove();
	$("#tabla_tutos").append("<tr style='font-size: 120%; margin-top:5px; margin-bottop:5px;'><th colspan='3'><center>"+object.titulo+"</center></th></tr>");
	for (var n=0;n<object.aNombre.length;n++){
		$("#tabla_tutos").append(
			"<tr><th><a href='#' id='"+object.aIds[n]+ "'> <img src='"+object.iconRef+"' class ='icon_tutos_android' title='"+object.tipo+"'></img></a></th> <th>"+object.aNombre[n]+"</th><th>"+object.desc[n]+"</th></tr>" );
	}
}

function cargarTutorialCorrespondiente(){
	
	$("#main_info").on("click","#idCamara", function() {
    	$("#main_info").load("tutosAndroid/tutos_camera.html");
	});
	$("#main_info").on("click","#idCamara", function() {
    	$("#main_info").load("tutosAndroid/tutos_camera.html");
	});
	


	//Common Libraries
	$("#main_info").on("click","#tutButterKnife", function() {
    	$("#main_info").load("tutosAndroid/tutos_butterknife.html");
	});
	$("#main_info").on("click","#idRxAndroid", function() {
    	$("#main_info").load("tutos_java/tutos_react_rxjava.html");
	});
	$("#main_info").on("click","#idRetrofit", function() {
    	$("#main_info").load("tutosAndroid/tutos_retrofit2.html");
	});
	$("#main_info").on("click","#idVolley", function() {
    	$("#main_info").load("tutosAndroid/tutos_volley.html");
	});
	$("#main_info").on("click","#idGSON", function() {
    	$("#main_info").load("tutosAndroid/tutos_json.html");
	});
	$("#main_info").on("click","#idTesting", function() {
    	$("#main_info").load("tutosAndroid/tutos_testing.html");
	});


	//android
	$("#main_info").on("click","#idActivity", function() {
    	$("#main_info").load("tutosAndroid/tutos_fragments.html");
	});
	$("#main_info").on("click","#idGradle", function() {
    	$("#main_info").load("tutosAndroid/tutos_gradle.html");
	});
	$("#main_info").on("click","#idServices", function() {
    	$("#main_info").load("tutosAndroid/tutos_services.html");
	});
	$("#main_info").on("click","#idBroadcastReceiver", function() {
    	$("#main_info").load("tutosAndroid/tutos_broadcast.html");
	});
	$("#main_info").on("click","#idIntentsWA", function() {
    	$("#main_info").load("tutosAndroid/tutos_intents.html");
	});
	$("#main_info").on("click","#idMaterialDesign", function() {
    	$("#main_info").load("tutosAndroid/tutos_materialdesign.html");
	});
	$("#main_info").on("click","#idMemoriaAppClass", function() {
    	$("#main_info").load("tutosAndroid/tutos_memoria.html");
	});	
	$("#main_info").on("click","#idTesting", function() {
    	$("#main_info").load("tutosAndroid/tutos_testing.html");
	});	


	//common classes
	$("#main_info").on("click","#idCamara", function() {
		$("#main_info").load("tutosAndroid/tutos_camara.html");
	});	
	$("#main_info").on("click","#idCustomDialog", function() {
    	$("#main_info").load("tutosAndroid/tutos_custom_dialog.html");
	});	
	$("#main_info").on("click","#idFragments", function() {
    	$("#main_info").load("tutosAndroid/tutos_fragments.html");
	});	
	$("#main_info").on("click","#idImageSwitcher", function() {
    	$("#main_info").load("tutosAndroid/tutos_imageSwitcher.html");
	});	
	$("#main_info").on("click","#idListView", function() {
    	$("#main_info").load("tutosAndroid/tutos_listview.html");
	});	
	$("#main_info").on("click","#idMenus", function() {
    	$("#main_info").load("tutosAndroid/tutos_menu.html");
	});	
	$("#main_info").on("click","#idNotificaciones", function() {
    	$("#main_info").load("tutosAndroid/tutos_user_notifications.html");
	});	
	$("#main_info").on("click","#idShared", function() {
    	$("#main_info").load("tutosAndroid/tutos_shared.html");
	});	
	$("#main_info").on("click","#idSelectorsAndShapes", function() {
    	$("#main_info").load("tutosAndroid/tutos_selector.html");
	});	
	$("#main_info").on("click","#idSqllite", function() {
    	$("#main_info").load("tutosAndroid/tutos_sql.html");
	});

	$("#main_info").on("click","#idAsynk", function() {
    	$("#main_info").load("tutosAndroid/tutos_async.html");
	});
	$("#main_info").on("click","#idThreadCommUI", function() {
    	$("#main_info").load("tutosAndroid/tutos_comm_ui_from_2thread.html");
	});
	$("#main_info").on("click","#idThreadsOrientationChanged", function() {
    	$("#main_info").load("tutosAndroid/tutos_orientation_changed.html");
	});

	//snippets
	$("#main_info").on("click","#idTimer", function() {
    	$("#main_info").load("tutosAndroid/tutos_timer.html");
	});
	$("#main_info").on("click","#idDrawerLayout", function() {
    	$("#main_info").load("tutosAndroid/tut_drawer.html");
	});
}