
$(document).ready(function () {
	
	//al inicio cargamos la pagina init_content
	$("#main_info").load("./webpages/init_content.html");
	
	addListenersDirectos();
	addListenersAndroid();
	addListenersKotlinJava();
	addListenersOtros();
	addListenersIOs();
	addListenersFlutter();
	addListenersJavaPoo();
	addListenersNodeJS();
	addListenersChallenge();
	addListenersWS(); 
	listenersWithDelegations();

	addNewListeners();



	//por el momento cargaremos la página nueva de tutos.
	//$("#main_info").load("webpages/android_tutos.html")
});


//simple function to hide show the number of visitors the wb has
var isShowingVisitors = true;

function addNewListeners(){

	$("#snippets_ld").click(function () {
		var url = "https://github.com/ArturoVillela/livedata_example/tree/main/app/src/main/java/com/firebaseapp/charlieandroidblog/livedata";
  		window.open(url, '_blank');
	});

	$("#snippets_mvvm").click(function () {
		var url = "https://github.com/ArturoVillela/viewmodel/tree/main/app/src/main/java/com/firebaseapp/charlieandroidblog/mvvmexample";
  		window.open(url, '_blank');
	});

	$("#snippets_fullproy").click(function () {
		var url = "https://github.com/ArturoVillela/full_mvvm_retrofit_compose/blob/main/app/src/main/java/com/firebaseapp/charlieandroidblog/referencemvvm/MainActivity.kt";
  		window.open(url, '_blank');
	});
	$("#snippets_ws").click(function () {
		var url = "https://charlieandroidblog.firebaseapp.com/tutosOtros/dogs.json";
  		window.open(url, '_blank');
	});

	$("#snippets_compose").click(function () {
		var url = "https://github.com/ArturoVillela/compose_snippets/tree/main/app/src/main/java/com/firebaseapp/charlieandroidblog/composesnippets";
  		window.open(url, '_blank');
	});


	//snippets_compose

}


//estos listeners funcionan cuando los dom elements han sido modificados o agregadosm pues dependen de un padre que si existe.
function listenersWithDelegations() {
	$("#main_info").on('click', "#idGetAndroidTutosPage", function () {
		$("#main_info").load("webpages/android_tutos.html");
	});
}


function addListenersKotlinJava() {
	$("#tutsKotlinIntro").click(function () {$("#main_info").load("tutos_kotlin/basic_kotlin.html");});
	$("#tutsRetrofitWithCorutinas").click(function () {$("#main_info").load("tutos_kotlin/kotlin_retrofitWithCorutines.html");});
	$("#tutsRetrofitWithRxJava").click(function () {$("#main_info").load("tutos_kotlin/kotlin_retroWithRx.html");});
	$("#tutsRefernceProyect").click(function () {$("#main_info").load("tutos_kotlin/kotlin_full_basics.html");});
	$("#tutsMVVMKotlin").click(function () {$("#main_info").load("tutos_kotlin/kotlin_mvvm.html");});
	$("#tutosDagger2").click(function () {$("#main_info").load("tutos_kotlin/tutos_dagger2.html");});
	$("#tutsLiveData").click(function () { $("#main_info").load("tutos_kotlin/kotlin_livedata.html");	});
	$("#tutsRecycleview").click(function () { $("#main_info").load("tutos_kotlin/kotlin_rv_with_ap.html");	});
	$("#tutos_testing").click(function () {$("#main_info").load("tutos_kotlin/kotlin_compose_testing.html"); });
	$("#tutsKJPOO").click(function () {$("#main_info").load("tutos_kotlin/tutos_oop.html");});
	$("#tutosKolections").click(function () {$("#main_info").load("tutos_kotlin/tutos_colections.html");});
	$("#tutosKJThreads").click(function () {$("#main_info").load("tutos_kotlin/tutos_threads.html");});
	$("#tutosKJLamdas").click(function () {$("#main_info").load("tutos_kotlin/tutos_lambdas.html");});
	$("#tutosKJComposables").click(function () {$("#main_info").load("tutos_kotlin/tutos_composables.html");});
	$("#tutosKJFlows").click(function () {$("#main_info").load("tutos_kotlin/tutos_flows.html");});
	$("#tutosKJNavigator").click(function () {$("#main_info").load("tutos_kotlin/tutos_navigation.html");});

	//tutosKJFlows

}

function addListenersIOs2() {
	console.log('de perdis entra esta madre...');
	$("#tutsIosIntroSwift").click(function () { console.log('aki si jala esta mdre...'); });
}

function addListenersNodeJS() {
	$("#tutosnodeHolaMundo").click(function () { $("#main_info").load("tutosNode/tutos_holamundo.html"); });
	$("#tutosnodeWS").click(function () { $("#main_info").load("tutosNode/tutos_node_ws.html"); });
	$("#tutosMaqetacion").click(function () { $("#main_info").load("tutosOtros/tutos_maquetacion_web.html"); });
}

function addListenersIOs() {
	$("#tutsIosIntroSwift").click(function () { $("#main_info").load("tutosIOs/basic_swift.html"); });
	$("#tutsIosPager").click(function () { $("#main_info").load("tutosIOs/tutos_ios_pager.html"); });
	$("#tutsIosTableView").click(function () { $("#main_info").load("tutosIOs/tutos_ios_table.html"); });
	$("#tutsIosCalculadora").click(function () { $("#main_info").load("tutosIOs/tutos_ios_calculadora.html"); });
	$("#tutos_ios_autolayoutpercent").click(function () { $("#main_info").load("tutosIOs/tutos_ios_autolayoutpercent.html"); });

	//tutsIosIntroSwift
}

function addListenersFlutter() {
	$("#tutsFlutter").click(function () { $("#main_info").load("tutos_flutter/tuto_flutter.html"); });
	$("#tutsFlutter2").click(function () { $("#main_info").load("tutos_flutter/tuto_flutter2.html"); });
	$("#tutsDart").click(function () { $("#main_info").load("tutos_flutter/tuto_dart.html"); });
	$("#tutsDart2").click(function () { $("#main_info").load("tutos_flutter/tuto_dart_ex1.html"); });
	$("#tutsReact101").click(function () { $("#main_info").load("tutos_flutter/tuto_react101.html"); });
	$("#tutsTypeScript").click(function () { $("#main_info").load("tutos_flutter/tuto_typescript.html"); });
	//tutsReact101
}

function addListenersOtros() { //tutsOtrosJQuery
	$("#tutsOtrosGit").click(function () { $("#main_info").load("tutosOtros/tutos_git.html"); });
	$("#tutsOtrosJQuery").click(function () { $("#main_info").load("tutosOtros/tutos_jquery.html"); });
	$("#tutsOtrosLibgdx").click(function () { $("#main_info").load("tutosOtros/tutos_libgdx.html"); });
	$("#tutsOtrosJavaColections").click(function () { $("#main_info").load("tutosOtros/tutos_java_col.html"); });
	$("#tutsOtrosWebMaquetacion").click(function () { $("#main_info").load("tutosOtros/tutos_maquetacion_web.html"); });
	$("#tutsOtrosGoDot").click(function () { $("#main_info").load("tutosOtros/tutos_godot.html"); });
	$("#tutsOtrosLinux").click(function () { $("#main_info").load("tutosOtros/tutos_linux1.html"); });
	//tutsOtrosMaquetacion
	//tutsOtrosJavaAngular2
}

function addListenersJavaPoo() {
	$("#tutosJava1").click(function () { $("#main_info").load("tutos_java/tutos_oop.html"); });
	$("#tutosMetodologiasAgiles").click(function () { $("#main_info").load("tutos_java/tutos_agiles.html"); });
	$("#tutosScrum").click(function () { $("#main_info").load("tutos_java/tutos_scrum.html"); });
	$("#tutosDesignPatterns").click(function () { $("#main_info").load("tutos_java/tutos_patterns.html"); });
	$("#tutosProgReactiva").click(function () { $("#main_info").load("tutos_java/tutos_react_rxjava.html"); });
	$("#tutosLambda").click(function () { $("#main_info").load("tutos_java/tutos_lambda.html"); });
	//tutosProgReactiva
	//tutosLambda
}

function addListenersDirectos() {
	$("#btnMenuInicio").click(function () { $("#main_info").load("webpages/init_content.html"); });
	$("#btnMenuContacto").click(function () { $("#main_info").load("contacto/contacto.html"); });
}

//addListenersChallenge
function addListenersChallenge() {
	$("#challenge_iq").click(function () { $("#main_info").load("tutos_challenges/i_q.html"); });
	$("#challenge_isomorphic").click(function () { $("#main_info").load("tutos_challenges/isomorphic.html"); });
	$("#challenge_fact-fibo").click(function () { $("#main_info").load("tutos_challenges/fact-fibo.html"); });
	$("#challenge_exercice_list").click(function () { $("#main_info").load("tutos_challenges/ejercicios.html"); });
	
	//challenge_intro..fibo
}

//addListenersWebServices
function addListenersWS() {
	$("#ws_users").click(function () { window.open("tutosWS/empleados.json"); });
}

function addListenersAndroid() {  //tutAndroid
	$("#tutAndroid").click(function () {$("#main_info").load("tutosAndroid/tut_android.html"); });
	$("#tutAndroid201").click(function () {$("#main_info").load("tutosAndroid/tut_android_201.html"); });
	$("#tutAndroidIQ").click(function () {$("#main_info").load("tutosAndroid/i_q.html"); });
	$("#tutosAndroidIDE").click(function () {$("#main_info").load("tutosAndroid/tutos_androidstudio.html"); });
	$("#tut_androidAll").click(function () {
	 	$("#main_info").load("webpages/android_tutos.html", function(){
	 		mostrarTodosLosElementos();
	 	});
	 });
	$("#tutAndroidApis").click(function () {$("#main_info").load("tutosAndroid/tutos_apis.html"); });
	// $("#tutAndroidStudio2").click(function () {$("#main_info").load("tutosAndroid/tutos_Androidstudio.html"); });
	$("#tutos_nkd").click(function () {$("#main_info").load("tutosAndroid/tutos_androidNDK.html"); });
	$("#tut_gradle").click(function () {$("#main_info").load("webpages/gradle.html"); });

	
}
