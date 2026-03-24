/**
 * Copyright 2021-present, Facebook, Inc. All rights reserved.
 *
 * This source code is licensed under the BSD-style license found in the
 * LICENSE file in the root directory of this source tree.
 */

"use strict";

const storage = new Map();

module.exports = class Cache {
    static async insert(key) {
        /**
         * Simple in-memory storage to replace Redis for local testing.
         */
        storage.set(key, "");

        // Set a 15-second expiration
        setTimeout(() => {
            storage.delete(key);
        }, 15000);
    }

    static async remove(key) {
        if (storage.has(key)) {
            storage.delete(key);
            return true;
        }
        return false;
    }
}
