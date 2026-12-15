"""Reproduce the two compatibility limits on the pinned core."""
import asyncio
import os
from pathlib import Path
import sys
import tempfile

from fastapi import HTTPException
from pydantic import ValidationError

scratch=tempfile.TemporaryDirectory()
os.environ.update(LNBITS_DATA_FOLDER=scratch.name,LNBITS_DATABASE_URL="",LNBITS_BACKEND_WALLET_CLASS="FakeWallet")
sys.path.insert(0,str(Path(os.environ["LNBITS_CORE_PATH"]).resolve()))
from lnbits.core.wasm_ext.api.host import ExtensionHostAPI
from lnbits.core.wasm_ext.api.runtime import ExtensionAPIHost
from lnbits.core.wasm_ext.routes.response import wasm_http_response

async def verify():
    try:
        wasm_http_response({"status":302,"headers":{"Location":"https://example.org/song"}})
    except HTTPException as error:
        assert error.status_code==500 and "header" in error.detail
    else:
        raise AssertionError("Revisit redirect support")
    for context,user in (("user","owner"),("event",None),("schedule","owner"),("websocket","owner")):
        api=ExtensionAPIHost(ExtensionHostAPI("trackshop",["wallet.create_and_spend"],context=context,user_id=user))
        try:
            await api.invoke("create-wallet",{"userId":"producer","name":"Test"})
        except (ValidationError,PermissionError):
            continue
        raise AssertionError("Revisit separate producer account support")
    print("Confirmed Location rejection and wallet ownership boundary")
if __name__=="__main__":
    asyncio.run(verify())
