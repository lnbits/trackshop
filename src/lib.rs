mod api;
mod host;
mod model;
mod split;

use serde_json::{Value, json};
wit_bindgen::generate!({ path: "wasm/trackshop.wit", world: "trackshop", generate_all });
struct Extension;
type Result<T = Value> = std::result::Result<T, &'static str>;

fn run(input: String, f: fn(Value) -> Result, http: bool, lnurl: bool) -> String {
    let result = serde_json::from_str::<Value>(&input)
        .map_err(|_| "Invalid JSON.")
        .and_then(f);
    let response = match result {
        Ok(data) if !http => data,
        Ok(body) => json!({"status":200,"body":body,"headers":{"Cache-Control":"no-store"}}),
        Err(reason) if lnurl => json!({"status":200,"body":{"status":"ERROR","reason":reason}}),
        Err(error) => json!({"status":400,"body":{"detail":error}}),
    };
    response.to_string()
}

macro_rules! routes{
    ($($name:ident),*)=>{impl Guest for Extension{
        $(fn $name(input:String)->String{ run(input,api::$name,true,matches!(stringify!($name),"live"|"offer"|"charge")) })*
        fn record_payment(input:String)->String{run(input,api::record_payment,false,false)}
        fn recover(input:String)->String{run(input,api::recover,false,false)}
    }};
}
routes!(
    list_wallets,
    select_stream,
    overview,
    current,
    fee,
    receiver,
    receivers,
    add_track,
    update_track,
    delete_track,
    sales,
    resume,
    live,
    offer,
    charge,
    download
);
export!(Extension);
#[cfg(test)]
mod tests;
