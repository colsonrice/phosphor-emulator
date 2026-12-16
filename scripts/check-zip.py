"""Preflight each newly downloaded file before calling the legacy survey tools."""
import stat
import sys
import zipfile

with zipfile.ZipFile(sys.argv[1]) as z:
    items = z.infolist()
    if len(items) > 300000 or sum(i.file_size for i in items) > 512 * 1024**2:
        raise ValueError("archive exceeds installer limits")
    names = set()
    for i in items:
        name = i.filename.rstrip("/").casefold()
        kind = stat.S_IFMT(i.external_attr >> 16)
        if (kind not in (0, stat.S_IFREG, stat.S_IFDIR) or i.flag_bits & 1
                or name in names or any(c in name for c in "\\:\r\n")
                or any(p in ("", ".", "..") for p in name.split("/"))
                or name.endswith((".exe", ".dylib", ".so", ".dll", ".app", ".zip", ".7z", ".rar", ".luac"))
                or i.file_size > 128 * 1024**2):
            raise ValueError("unsafe or unsupported archive entry")
        names.add(name)
    if z.testzip() is not None:
        raise ValueError("damaged archive")
