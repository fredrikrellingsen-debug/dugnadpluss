'use strict';

if (process.platform === 'win32') {
  const fs = require('node:fs');

  function convertIfNotSymlink(err, targetPath) {
    if (!err || err.code !== 'EISDIR') {
      return err;
    }
    try {
      const stat = fs.lstatSync(targetPath);
      if (!stat.isSymbolicLink()) {
        err.code = 'EINVAL';
      }
    } catch {
      // Keep original error if lstat fails
    }
    return err;
  }

  const origReadlinkSync = fs.readlinkSync;
  fs.readlinkSync = function patchedReadlinkSync(targetPath, options) {
    try {
      return origReadlinkSync.call(fs, targetPath, options);
    } catch (err) {
      throw convertIfNotSymlink(err, targetPath);
    }
  };

  const origReadlink = fs.readlink;
  fs.readlink = function patchedReadlink(targetPath, options, callback) {
    const cb = typeof options === 'function' ? options : callback;
    const opts = typeof options === 'function' ? undefined : options;
    const wrappedCb = function (err, linkString) {
      if (err) {
        return cb(convertIfNotSymlink(err, targetPath));
      }
      return cb(null, linkString);
    };
    if (opts !== undefined) {
      return origReadlink.call(fs, targetPath, opts, wrappedCb);
    }
    return origReadlink.call(fs, targetPath, wrappedCb);
  };

  if (fs.promises && typeof fs.promises.readlink === 'function') {
    const origPromisesReadlink = fs.promises.readlink;
    fs.promises.readlink = async function patchedPromisesReadlink(targetPath, options) {
      try {
        return await origPromisesReadlink.call(fs.promises, targetPath, options);
      } catch (err) {
        throw convertIfNotSymlink(err, targetPath);
      }
    };
  }
}
