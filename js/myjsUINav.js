

var aBotonesMenu; //todos los btns del menu de navegacion
var aSubBtnsAndroid; 
var aSubBtnsIos; 
var aSubBtnsOtros; 
var aSubBtnsJava; 
var aSubBtnsNode;
var aSubBtnKotlin; //agregamos el subBoton para navegacion.

var btnInicio; //el boton de menu.. el cual cambiaremos su estado a active para mostrar como seleccionado
var btnAndroid; 
var btnKotling;//agregando el nuevo btn
var btnIos;
var btnTutosVarios;
var btnContacto;
var btnTutosJavaPOO;
var btnTutosNodeJS;


$(document).ready(function(){
	//alert("hola mundo.")
	 cargarVariables();//inicializa botones del navegador
     menu_clicks();	
});

function cargarVariables(){
	aBotonesMenu = $(".btn_menu"); //css class de todos los btn del menu
	aSubBtnsAndroid = $(".subBtnAndroid"); //css class de los subbotones de android
	aSubBtnsIos = $(".subBtnIos"); //css class de los subbotones de ios
	aSubBtnsFlutter = $(".subBtnFlutter"); //css class de los subbotones de ios
	aSubBtnsOtros = $(".subBtnOtros"); //css class de los subbotones de otros
	aSubBtnsJava = $(".subBtnTutosPOO"); //css class de todos los subbotones de tutos java/poo
	aSubBtnsNode = $(".subBtnTutosNode"); // css class de todos los subbotones de tutos nodejs
	aSubBtnsChallenge = $(".subBtnChallenge"); // css class de todos los subbotones de tutos nodejs
	aSubBtnKotlin = $(".subBtnKotlin") // css class de todos los subbotones de de kotlin.
	
	btnInicio = $("#btnMenuInicio");
	btnAndroid = $("#btnMenuAndroid");
	btnKotling = $('#btnMenuKotlin');
	btnIos = $("#btnMenuIos");
	btnFlutter = $('#btnMenuFlutter');
	btnTutosVarios = $("#btnMenuTutosOtros");
	btnContacto = $("#btnMenuContacto");
	btnTutosJavaPOO = $("#btnMenuTutosJava");
	btnTutosNodeJS = $("#btnMenuTutosNode");
	btnChallenge = $("#btnMenuChallenge");
}

function menu_clicks(){
	aSubBtnsAndroid.click(function(){ //manejamos los cliks de los subbotones de tutos android
		aBotonesMenu.removeClass( "active" );
		btnAndroid.addClass("active");
	});
	

	aSubBtnsIos.click(function(){console.log("sub btn ios clicked...");
		aBotonesMenu.removeClass("active");
		btnIos.addClass("active");
	});

	aSubBtnsFlutter.click(function(){ //manejamos los cliks de los subbotones de tutos flutter
		aBotonesMenu.removeClass( "active" );
		btnFlutter.addClass("active");
	});

	aSubBtnsOtros.click(function(){ //manejamos los cliks de los subbotones de tutos otros
		aBotonesMenu.removeClass( "active" );
		btnTutosVarios.addClass("active");
	});
	aSubBtnsJava.click(function(){ //manejamos los cliks de los subbotones de tutos otros
		aBotonesMenu.removeClass( "active" );
		btnTutosJavaPOO.addClass("active");		
	});
	aSubBtnsNode.click(function(){
		aBotonesMenu.removeClass("active");
		btnTutosNodeJS.addClass("active");
	});
	aSubBtnsChallenge.click(function(){
		aBotonesMenu.removeClass("active");
		btnChallenge.addClass("active");
	});
	aSubBtnKotlin.click(function(){ //manejamos los cliks de los subbotones de tutos android
		aBotonesMenu.removeClass( "active" );
		btnKotling.addClass("active");
	});

	btnInicio.click(function(){
		aBotonesMenu.removeClass( "active" );
		btnInicio.addClass( "active" );
	});
	btnContacto.click(function() {
		aBotonesMenu.removeClass( "active" );
		btnContacto.addClass("active");
	});
}




















