// arquivo para comunicar com o banco de dados

import {knex as knexConfig} from 'knex'

import config from "../../knexfile"

export const knex = knexConfig(config)