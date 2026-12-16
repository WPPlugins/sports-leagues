<?php
/**
 * Sports Leagues :: Data Port - the Import & Export page.
 *
 * One definition per data type (columns, counts, wording), read by the Import tab and the Export tab,
 * so an export has the same headers and order as the grid it pastes back into.
 *
 * @since   0.15.0
 * @package Sports_Leagues
 */

/**
 * Sports Leagues :: Data Port class.
 *
 * @since 0.15.0
 */
class Sports_Leagues_Data_Port {

	/**
	 * Parent plugin class.
	 *
	 * @var Sports_Leagues
	 * @since 0.15.0
	 */
	protected $plugin;

	/**
	 * Posts read per query while exporting.
	 *
	 * @since 0.15.0
	 */
	const EXPORT_PAGE_SIZE = 200;

	/**
	 * Stage, group and round cells already worked out in this export, by stage / part key.
	 *
	 * @var string[]
	 * @since 0.15.0
	 */
	private $export_stage_cells = [];

	/**
	 * Constructor.
	 *
	 * @param Sports_Leagues $plugin Main plugin object.
	 *
	 * @since 0.15.0
	 */
	public function __construct( $plugin ) {
		$this->plugin = $plugin;

		add_action( 'admin_init', [ $this, 'download_csv' ] );
	}

	/**
	 * Data types of the Import & Export page, in tab order (board 13).
	 *
	 * @return array[] {slug, title, icon, count, count_label, columns, messages, export_url}
	 * @since 0.15.0
	 */
	public function get_pages(): array {

		$options = $this->plugin->data->get_import_options();

		return [
			$this->get_page(
				[
					'slug'      => 'teams',
					'title'     => __( 'Teams', 'sports-leagues' ),
					'icon'      => 'team',
					'post_type' => 'sl_team',
					'columns'   => $this->with_custom_fields( $this->get_team_columns( $options ), 'team_custom_fields' ),
					/* translators: %s: number of teams */
					'count'     => _n_noop( '%s team', '%s teams', 'sports-leagues' ),
					'text'      => [
						'insert'     => __( 'Every row becomes a new team', 'sports-leagues' ),
						/* translators: %s: title of the column rows are matched by, e.g. Team ID */
						'update'     => __( 'Rows find their teams by %s', 'sports-leagues' ),
						/* translators: 1: ID column title, 2: External ID column title */
						'no_id'      => __( 'Update needs the %1$s or %2$s column, so each row can find its team. Add one with Change Import Columns.', 'sports-leagues' ),
						/* translators: 1: ID column title, 2: External ID column title */
						'id_ignored' => __( '%1$s is ignored when adding new teams. To keep your own IDs, use %2$s.', 'sports-leagues' ),
						/* translators: %s: title of the name column */
						'no_name'    => __( 'Insert needs the %s column: every new team needs a name. Add it with Change Import Columns.', 'sports-leagues' ),
					],
				]
			),
			$this->get_page(
				[
					'slug'      => 'players',
					'title'     => __( 'Players', 'sports-leagues' ),
					'icon'      => 'player',
					'post_type' => 'sl_player',
					'columns'   => $this->with_custom_fields( $this->get_player_columns( $options ), 'player_custom_fields' ),
					/* translators: %s: number of players */
					'count'     => _n_noop( '%s player', '%s players', 'sports-leagues' ),
					'text'      => [
						'insert'     => __( 'Every row becomes a new player', 'sports-leagues' ),
						/* translators: %s: title of the column rows are matched by, e.g. Player ID */
						'update'     => __( 'Rows find their players by %s', 'sports-leagues' ),
						/* translators: 1: ID column title, 2: External ID column title */
						'no_id'      => __( 'Update needs the %1$s or %2$s column, so each row can find its player. Add one with Change Import Columns.', 'sports-leagues' ),
						/* translators: 1: ID column title, 2: External ID column title */
						'id_ignored' => __( '%1$s is ignored when adding new players. To keep your own IDs, use %2$s.', 'sports-leagues' ),
						/* translators: %s: title of the name column */
						'no_name'    => __( 'Insert needs the %s column: every new player needs a name. Add it with Change Import Columns.', 'sports-leagues' ),
					],
				]
			),
			$this->get_page(
				[
					'slug'      => 'staff',
					'title'     => __( 'Staff', 'sports-leagues' ),
					'icon'      => 'staff',
					'post_type' => 'sl_staff',
					'columns'   => $this->with_custom_fields( $this->get_staff_columns( $options ), 'staff_custom_fields' ),
					/* translators: %s: number of staff members */
					'count'     => _n_noop( '%s person', '%s people', 'sports-leagues' ),
					'text'      => [
						'insert'     => __( 'Every row becomes a new person', 'sports-leagues' ),
						/* translators: %s: title of the column rows are matched by, e.g. Staff ID */
						'update'     => __( 'Rows find their people by %s', 'sports-leagues' ),
						/* translators: 1: ID column title, 2: External ID column title */
						'no_id'      => __( 'Update needs the %1$s or %2$s column, so each row can find its person. Add one with Change Import Columns.', 'sports-leagues' ),
						/* translators: 1: ID column title, 2: External ID column title */
						'id_ignored' => __( '%1$s is ignored when adding new people. To keep your own IDs, use %2$s.', 'sports-leagues' ),
						/* translators: %s: title of the name column */
						'no_name'    => __( 'Insert needs the %s column: every new person needs a name. Add it with Change Import Columns.', 'sports-leagues' ),
					],
				]
			),
			$this->get_page(
				[
					'slug'      => 'officials',
					'title'     => __( 'Officials', 'sports-leagues' ),
					'icon'      => 'official',
					'post_type' => 'sl_official',
					'columns'   => $this->with_custom_fields( $this->get_official_columns( $options ), 'official_custom_fields' ),
					/* translators: %s: number of officials */
					'count'     => _n_noop( '%s official', '%s officials', 'sports-leagues' ),
					'text'      => [
						'insert'     => __( 'Every row becomes a new official', 'sports-leagues' ),
						/* translators: %s: title of the column rows are matched by, e.g. Official ID */
						'update'     => __( 'Rows find their officials by %s', 'sports-leagues' ),
						/* translators: 1: ID column title, 2: External ID column title */
						'no_id'      => __( 'Update needs the %1$s or %2$s column, so each row can find its official. Add one with Change Import Columns.', 'sports-leagues' ),
						/* translators: 1: ID column title, 2: External ID column title */
						'id_ignored' => __( '%1$s is ignored when adding new officials. To keep your own IDs, use %2$s.', 'sports-leagues' ),
						/* translators: %s: title of the name column */
						'no_name'    => __( 'Insert needs the %s column: every new official needs a name. Add it with Change Import Columns.', 'sports-leagues' ),
					],
				]
			),
			$this->get_page(
				[
					'slug'      => 'venues',
					'title'     => __( 'Venues', 'sports-leagues' ),
					'icon'      => 'venue',
					'post_type' => 'sl_venue',
					'columns'   => $this->with_custom_fields( $this->get_venue_columns(), 'venue_custom_fields' ),
					/* translators: %s: number of venues */
					'count'     => _n_noop( '%s venue', '%s venues', 'sports-leagues' ),
					'text'      => [
						'insert'     => __( 'Every row becomes a new venue', 'sports-leagues' ),
						/* translators: %s: title of the column rows are matched by, e.g. Venue ID */
						'update'     => __( 'Rows find their venues by %s', 'sports-leagues' ),
						/* translators: 1: ID column title, 2: External ID column title */
						'no_id'      => __( 'Update needs the %1$s or %2$s column, so each row can find its venue. Add one with Change Import Columns.', 'sports-leagues' ),
						/* translators: 1: ID column title, 2: External ID column title */
						'id_ignored' => __( '%1$s is ignored when adding new venues. To keep your own IDs, use %2$s.', 'sports-leagues' ),
						/* translators: %s: title of the name column */
						'no_name'    => __( 'Insert needs the %s column: every new venue needs a name. Add it with Change Import Columns.', 'sports-leagues' ),
					],
				]
			),
			$this->get_page(
				[
					'slug'      => 'games',
					'title'     => __( 'Games', 'sports-leagues' ),
					'icon'      => 'game',
					'post_type' => 'sl_game',
					'columns'   => $this->get_game_columns( $options ),
					/* translators: %s: number of games */
					'count'     => _n_noop( '%s game', '%s games', 'sports-leagues' ),
					'text'      => [
						'insert'       => __( 'New games; one already there is skipped', 'sports-leagues' ),
						/* translators: %s: title of the column rows are matched by, e.g. Game ID */
						'update'       => __( 'Rows find their games by %s', 'sports-leagues' ),
						/* translators: 1: ID column title, 2: External ID column title */
						'no_id'        => __( 'Update needs the %1$s or %2$s column, so each row can find its game. Add one with Change Import Columns.', 'sports-leagues' ),
						/* translators: 1: ID column title, 2: External ID column title */
						'id_ignored'   => __( '%1$s is ignored when adding new games. To keep your own IDs, use %2$s.', 'sports-leagues' ),
						'no_name'      => __( 'Insert needs the Stage, Home Team and Away Team columns: every new game needs them. Add them with Change Import Columns.', 'sports-leagues' ),
						'columns_note' => __( 'A tournament with one stage can be named on its own.', 'sports-leagues' ),
					],
				]
			),
		];
	}

	/**
	 * Build one data type: count, count label and the messages with their column titles filled in.
	 *
	 * @param array $type Type definition, see get_pages().
	 *
	 * @return array
	 * @since 0.15.0
	 */
	private function get_page( array $type ): array {

		$count = $this->get_post_count( $type['post_type'] );
		$text  = $type['text'];

		$titles = [];

		foreach ( $type['columns'] as $column ) {
			if ( ! empty( $column['sl_tool'] ) ) {
				$titles[ $column['sl_tool'] ] = $column['title'];
			}
		}

		return [
			'slug'        => $type['slug'],
			'title'       => $type['title'],
			'icon'        => $type['icon'],
			'count'       => $count,
			'count_label' => $count
				? sprintf( translate_nooped_plural( $type['count'], $count, 'sports-leagues' ), number_format_i18n( $count ) )
				: __( 'None yet', 'sports-leagues' ),
			'post_type'   => $type['post_type'],
			'columns'     => $type['columns'],
			'messages'    => [
				'insert'       => $text['insert'],
				'update'       => $text['update'], // %s is the column in use: the app fills it in
				'no_id'        => sprintf( $text['no_id'], $titles['id'], $titles['external_id'] ),
				'id_ignored'   => sprintf( $text['id_ignored'], $titles['id'], $titles['external_id'] ),
				'no_name'      => sprintf( $text['no_name'], $titles['name'] ?? '' ), // Games has no name column: its sentence names the three it needs
				'columns_note' => $text['columns_note'] ?? '',
			],
			'export_url'  => $this->get_export_url( $type['slug'] ),
			'tournaments' => 'sl_game' === $type['post_type'] ? $this->get_export_tournaments() : null,
		];
	}

	/**
	 * Published + hidden posts of a type: the set the export writes.
	 *
	 * @param string $post_type Post type.
	 *
	 * @return int
	 * @since 0.15.0
	 */
	private function get_post_count( string $post_type ): int {

		$counts = wp_count_posts( $post_type );

		return (int) ( $counts->publish ?? 0 ) + (int) ( $counts->{'sl-hidden'} ?? 0 );
	}

	/**
	 * Download URL of a type's CSV. Raw (not wp_nonce_url(), which HTML-escapes the "&"), because
	 * it goes to the app as data; the app adds `columns[]` and `tournament`.
	 *
	 * @param string $slug Type slug.
	 *
	 * @return string
	 * @since 0.15.0
	 */
	private function get_export_url( string $slug ): string {
		return add_query_arg(
			[
				'page'      => 'sl-import-tool',
				'sl_export' => $slug,
				'sl_nonce'  => wp_create_nonce( 'sl_export' ),
			],
			admin_url( 'admin.php' )
		);
	}

	/**
	 * Add one column per custom field of a type.
	 *
	 * @param array  $columns Columns.
	 * @param string $option  Plugin option holding the custom field labels.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	private function with_custom_fields( array $columns, string $option ): array {

		$custom_fields = Sports_Leagues_Options::get_value( $option );

		if ( ! empty( $custom_fields ) && is_array( $custom_fields ) ) {
			// The label as stored: it's the key in _sl_custom_fields. The app prints it as text.
			foreach ( $custom_fields as $custom_field ) {
				$columns[] = [
					'name'  => 'cf__' . $custom_field,
					/* translators: %s: custom field label */
					'title' => sprintf( __( 'Custom Field: %s', 'sports-leagues' ), $custom_field ),
				];
			}
		}

		return $columns;
	}

	/**
	 * Player columns.
	 *
	 * @param array $options Dropdown options, see Sports_Leagues_Data::get_import_options().
	 *
	 * @return array
	 * @since 0.15.0
	 */
	private function get_player_columns( array $options ): array {
		return [
			[
				'name'    => 'player_name',
				'title'   => __( 'Player Name', 'sports-leagues' ),
				'sl_tool' => 'name',
				'visible' => true,
				'width'   => 120,
			],
			[
				'name'  => 'short_name',
				'title' => __( 'Short Name', 'sports-leagues' ),
				'width' => 120,
			],
			[
				'name'  => 'full_name',
				'title' => __( 'Full Name', 'sports-leagues' ),
				'width' => 150,
			],
			[
				'name'    => 'weight',
				'title'   => __( 'Weight', 'sports-leagues' ),
				'visible' => true,
			],
			[
				'name'    => 'height',
				'title'   => __( 'Height', 'sports-leagues' ),
				'visible' => true,
			],
			[
				'name'         => 'position',
				'title'        => __( 'Position', 'sports-leagues' ),
				'visible'      => true,
				'autocomplete' => true,
				'width'        => 150,
				'source'       => $options['positions'],
				'type'         => 'dropdown',
			],
			[
				'name'         => 'current_team',
				'title'        => __( 'Current Team', 'sports-leagues' ),
				'type'         => 'dropdown',
				'source'       => $options['teams'],
				'strict'       => true,
				'autocomplete' => true,
			],
			[
				'name'         => 'national_team',
				'title'        => __( 'National Team', 'sports-leagues' ),
				'type'         => 'dropdown',
				'source'       => $options['teams'],
				'strict'       => true,
				'autocomplete' => true,
			],
			[
				'name'  => 'place_of_birth',
				'title' => __( 'Place of Birth', 'sports-leagues' ),
			],
			[
				'name'  => 'date_of_birth',
				'title' => __( 'Date of Birth', 'sports-leagues' ),
				'type'  => 'date',
			],
			[
				'name'  => 'date_of_death',
				'title' => __( 'Date of Death', 'sports-leagues' ),
				'type'  => 'date',
			],
			[
				'name'         => 'country_of_birth',
				'title'        => __( 'Country of Birth', 'sports-leagues' ),
				'source'       => $options['countries'],
				'strict'       => true,
				'type'         => 'dropdown',
				'autocomplete' => true,
			],
			[
				'name'         => 'nationality_1',
				'title'        => __( 'Nationality', 'sports-leagues' ),
				'source'       => $options['countries'],
				'strict'       => true,
				'type'         => 'dropdown',
				'autocomplete' => true,
			],
			[
				'name'         => 'nationality_2',
				'title'        => __( 'Nationality 2', 'sports-leagues' ),
				'source'       => $options['countries'],
				'strict'       => true,
				'type'         => 'dropdown',
				'autocomplete' => true,
			],
			[
				'name'  => 'bio',
				'type'  => 'textarea',
				'title' => __( 'Bio', 'sports-leagues' ),
			],
			[
				'name'    => 'player_id',
				'title'   => __( 'Player ID', 'sports-leagues' ),
				'type'    => 'numeric',
				'sl_tool' => 'id',
			],
			[
				'name'    => 'player_external_id',
				'title'   => __( 'Player External ID', 'sports-leagues' ),
				'sl_tool' => 'external_id',
			],
		];
	}

	/**
	 * Venue columns.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	private function get_venue_columns(): array {
		return [
			[
				'name'    => 'venue_title',
				'title'   => __( 'Venue Title', 'sports-leagues' ),
				'visible' => true,
				'sl_tool' => 'name',
			],
			[
				'name'  => 'address',
				'title' => __( 'Address', 'sports-leagues' ),
			],
			[
				'name'    => 'city',
				'title'   => __( 'City', 'sports-leagues' ),
				'visible' => true,
			],
			[
				'name'  => 'website',
				'title' => __( 'Website', 'sports-leagues' ),
			],
			[
				'name'  => 'capacity',
				'title' => __( 'Capacity', 'sports-leagues' ),
			],
			[
				'name'  => 'opened',
				'title' => __( 'Opened', 'sports-leagues' ),
			],
			[
				'name'  => 'description',
				'type'  => 'textarea',
				'title' => __( 'Description', 'sports-leagues' ),
			],
			[
				'name'    => 'venue_id',
				'title'   => __( 'Venue ID', 'sports-leagues' ),
				'type'    => 'numeric',
				'sl_tool' => 'id',
			],
			[
				'name'    => 'venue_external_id',
				'title'   => __( 'Venue External ID', 'sports-leagues' ),
				'sl_tool' => 'external_id',
			],
		];
	}

	/**
	 * Staff columns.
	 *
	 * @param array $options Dropdown options, see Sports_Leagues_Data::get_import_options().
	 *
	 * @return array
	 * @since 0.15.0
	 */
	private function get_staff_columns( array $options ): array {
		return [
			[
				'name'    => 'staff_name',
				'title'   => __( 'Staff Name', 'sports-leagues' ),
				'visible' => true,
				'sl_tool' => 'name',
			],
			[
				'name'  => 'short_name',
				'title' => __( 'Short Name', 'sports-leagues' ),
			],
			[
				'name'         => 'current_team',
				'title'        => __( 'Current Team', 'sports-leagues' ),
				'type'         => 'dropdown',
				'source'       => $options['teams'],
				'strict'       => true,
				'autocomplete' => true,
			],
			[
				'name'    => 'job_title',
				'title'   => __( 'Job Title', 'sports-leagues' ),
				'visible' => true,
			],
			[
				'name'  => 'place_of_birth',
				'title' => __( 'Place of Birth', 'sports-leagues' ),
			],
			[
				'name'  => 'date_of_birth',
				'title' => __( 'Date of Birth', 'sports-leagues' ),
				'type'  => 'date',
			],
			[
				'name'         => 'nationality_1',
				'title'        => __( 'Nationality', 'sports-leagues' ),
				'source'       => $options['countries'],
				'strict'       => true,
				'type'         => 'dropdown',
				'autocomplete' => true,
			],
			[
				'name'         => 'nationality_2',
				'title'        => __( 'Nationality 2', 'sports-leagues' ),
				'source'       => $options['countries'],
				'strict'       => true,
				'type'         => 'dropdown',
				'autocomplete' => true,
			],
			[
				'name'  => 'bio',
				'type'  => 'textarea',
				'title' => __( 'Bio', 'sports-leagues' ),
			],
			[
				'name'    => 'staff_id',
				'title'   => __( 'Staff ID', 'sports-leagues' ),
				'sl_tool' => 'id',
				'type'    => 'numeric',
			],
			[
				'name'    => 'staff_external_id',
				'title'   => __( 'Staff External ID', 'sports-leagues' ),
				'sl_tool' => 'external_id',
			],
		];
	}

	/**
	 * Team columns.
	 *
	 * @param array $options Dropdown options, see Sports_Leagues_Data::get_import_options().
	 *
	 * @return array
	 * @since 0.15.0
	 */
	private function get_team_columns( array $options ): array {
		return [
			[
				'name'    => 'team_title',
				'title'   => __( 'Team Title', 'sports-leagues' ),
				'visible' => true,
				'sl_tool' => 'name',
			],
			[
				'name'  => 'abbreviation',
				'title' => __( 'Abbreviation', 'sports-leagues' ),
			],
			[
				'name'    => 'city',
				'title'   => __( 'City', 'sports-leagues' ),
				'visible' => true,
			],
			[
				'name'         => 'country',
				'title'        => __( 'Country', 'sports-leagues' ),
				'type'         => 'dropdown',
				'autocomplete' => true,
				'source'       => $options['countries'],
				'strict'       => true,
			],
			[
				'name'  => 'address',
				'title' => __( 'Address', 'sports-leagues' ),
			],
			[
				'name'  => 'website',
				'title' => __( 'Website', 'sports-leagues' ),
			],
			[
				'name'  => 'founded',
				'title' => __( 'Founded', 'sports-leagues' ),
			],
			[
				'name'   => 'is_national_team',
				'title'  => __( 'National Team', 'sports-leagues' ),
				'type'   => 'dropdown',
				'source' => [ 'yes', 'no' ],
				'strict' => true,
			],
			[
				'name'    => 'team_id',
				'title'   => __( 'Team ID', 'sports-leagues' ),
				'sl_tool' => 'id',
				'type'    => 'numeric',
			],
			[
				'name'    => 'team_external_id',
				'title'   => __( 'Team External ID', 'sports-leagues' ),
				'sl_tool' => 'external_id',
			],
		];
	}

	/**
	 * Official columns.
	 *
	 * @param array $options Dropdown options, see Sports_Leagues_Data::get_import_options().
	 *
	 * @return array
	 * @since 0.15.0
	 */
	private function get_official_columns( array $options ): array {
		return [
			[
				'name'    => 'official_name',
				'title'   => __( 'Official Name', 'sports-leagues' ),
				'visible' => true,
				'sl_tool' => 'name',
			],
			[
				'name'  => 'short_name',
				'title' => __( 'Short Name', 'sports-leagues' ),
			],
			[
				'name'  => 'place_of_birth',
				'title' => __( 'Place of Birth', 'sports-leagues' ),
			],
			[
				'name'  => 'date_of_birth',
				'title' => __( 'Date of Birth', 'sports-leagues' ),
				'type'  => 'date',
			],
			[
				'name'         => 'nationality_1',
				'title'        => __( 'Nationality', 'sports-leagues' ),
				'type'         => 'dropdown',
				'source'       => $options['countries'],
				'strict'       => true,
				'autocomplete' => true,
			],
			[
				'name'         => 'nationality_2',
				'title'        => __( 'Nationality 2', 'sports-leagues' ),
				'type'         => 'dropdown',
				'source'       => $options['countries'],
				'strict'       => true,
				'autocomplete' => true,
			],
			[
				'name'  => 'bio',
				'type'  => 'textarea',
				'title' => __( 'Bio', 'sports-leagues' ),
			],
			[
				'name'    => 'official_id',
				'title'   => __( 'Official ID', 'sports-leagues' ),
				'sl_tool' => 'id',
				'type'    => 'numeric',
			],
			[
				'name'    => 'official_external_id',
				'title'   => __( 'Official External ID', 'sports-leagues' ),
				'sl_tool' => 'external_id',
			],
		];
	}

	/**
	 * Games columns, in the order of board 13b. Period, overtime and points columns follow Sport Setup, as the game editor does.
	 *
	 * Stage, Group and Round aren't strict: a one-stage tournament's own name is valid but isn't in the Stage list,
	 * and whether a Group or Round fits depends on the row's Stage, which the server checks.
	 *
	 * @param array $options Dropdown options, see Sports_Leagues_Data::get_import_options().
	 *
	 * @return array
	 * @since 0.15.0
	 */
	private function get_game_columns( array $options ): array {

		$stage_options  = $this->get_game_stage_options();
		$special_source = [];

		foreach ( $this->plugin->game->get_special_statuses() as $special_id => $special_name ) {
			$special_source[] = [
				'id'   => $special_id,
				'name' => $special_name,
			];
		}

		$columns = [
			[
				'name'            => 'stage',
				'title'           => __( 'Stage', 'sports-leagues' ),
				'visible'         => true,
				'type'            => 'dropdown',
				'source'          => $stage_options['stages'],
				'autocomplete'    => true,
				'insert_required' => true,
				'hint'            => __( 'Tournament › Stage', 'sports-leagues' ),
				'width'           => 280,
			],
			[
				'name'    => 'game_day',
				'title'   => __( 'Game Day', 'sports-leagues' ),
				'visible' => true,
				'type'    => 'numeric',
				'width'   => 84,
			],
			[
				'name'    => 'kickoff',
				'title'   => __( 'Kickoff', 'sports-leagues' ),
				'visible' => true,
				'type'    => 'datetime',
				'hint'    => 'YYYY-MM-DD HH:MM',
				'width'   => 140,
			],
			[
				'name'            => 'team_home',
				'title'           => __( 'Home Team', 'sports-leagues' ),
				'visible'         => true,
				'type'            => 'dropdown',
				'source'          => $options['teams'],
				'strict'          => true,
				'autocomplete'    => true,
				'insert_required' => true,
				'width'           => 170,
			],
			[
				'name'            => 'team_away',
				'title'           => __( 'Away Team', 'sports-leagues' ),
				'visible'         => true,
				'type'            => 'dropdown',
				'source'          => $options['teams'],
				'strict'          => true,
				'autocomplete'    => true,
				'insert_required' => true,
				'width'           => 170,
			],
			[
				'name'    => 'game_external_id',
				'title'   => __( 'Game External ID', 'sports-leagues' ),
				'visible' => true,
				'sl_tool' => 'external_id',
				'width'   => 140,
			],
			[
				'name'    => 'game_id',
				'title'   => __( 'Game ID', 'sports-leagues' ),
				'type'    => 'numeric',
				'sl_tool' => 'id',
				'hint'    => __( 'Update only', 'sports-leagues' ),
				'width'   => 72,
			],
			[
				'name'         => 'group',
				'title'        => __( 'Group', 'sports-leagues' ),
				'type'         => 'dropdown',
				'source'       => $stage_options['groups'],
				'autocomplete' => true,
				'hint'         => __( 'empty = the only one', 'sports-leagues' ),
			],
			[
				'name'         => 'round',
				'title'        => __( 'Round', 'sports-leagues' ),
				'type'         => 'dropdown',
				'source'       => $stage_options['rounds'],
				'autocomplete' => true,
				'hint'         => __( 'empty = the only one', 'sports-leagues' ),
			],
			[
				'name'         => 'venue',
				'title'        => __( 'Venue', 'sports-leagues' ),
				'type'         => 'dropdown',
				'source'       => $this->get_venue_source(),
				'strict'       => true,
				'autocomplete' => true,
				'width'        => 170,
			],
			[
				'name'  => 'attendance',
				'title' => __( 'Attendance', 'sports-leagues' ),
				'type'  => 'numeric',
			],
			[
				'name'   => 'status',
				'title'  => __( 'Status', 'sports-leagues' ),
				'type'   => 'dropdown',
				'strict' => true,
				'hint'   => __( 'Finished, Postponed…', 'sports-leagues' ),
				'source' => array_merge(
					[
						[
							'id'   => 'finished',
							'name' => __( 'Finished', 'sports-leagues' ),
						],
						[
							'id'   => 'upcoming',
							'name' => __( 'Upcoming', 'sports-leagues' ),
						],
					],
					$special_source
				),
			],
			[
				'name'  => 'home_score',
				'title' => __( 'Home Score', 'sports-leagues' ),
				'type'  => 'numeric',
				'width' => 96,
			],
			[
				'name'  => 'away_score',
				'title' => __( 'Away Score', 'sports-leagues' ),
				'type'  => 'numeric',
				'width' => 96,
			],
			[
				'name'   => 'result',
				'title'  => __( 'Result', 'sports-leagues' ),
				'type'   => 'dropdown',
				'strict' => true,
				'hint'   => __( 'empty = from the scores', 'sports-leagues' ),
				'width'  => 180,
				'source' => [
					[
						'id'   => 'ft_win',
						'name' => __( 'Home win', 'sports-leagues' ),
					],
					[
						'id'   => 'ov_win',
						'name' => __( 'Home win in overtime', 'sports-leagues' ),
					],
					[
						'id'   => 'pen_win',
						'name' => __( 'Home win on penalties', 'sports-leagues' ),
					],
					[
						'id'   => 'draw',
						'name' => __( 'Draw', 'sports-leagues' ),
					],
					[
						'id'   => 'pen_loss',
						'name' => __( 'Away win on penalties', 'sports-leagues' ),
					],
					[
						'id'   => 'ov_loss',
						'name' => __( 'Away win in overtime', 'sports-leagues' ),
					],
					[
						'id'   => 'ft_loss',
						'name' => __( 'Away win', 'sports-leagues' ),
					],
				],
			],
		];

		$num_of_periods = (int) Sports_Leagues_Config::get_value( 'num_of_periods', '3' );

		for ( $period = 1; $period <= $num_of_periods; $period++ ) {
			$columns[] = [
				'name'  => 'home_p' . $period,
				/* translators: %d: period number */
				'title' => sprintf( __( 'Home P%d', 'sports-leagues' ), $period ),
				'type'  => 'numeric',
			];
			$columns[] = [
				'name'  => 'away_p' . $period,
				/* translators: %d: period number */
				'title' => sprintf( __( 'Away P%d', 'sports-leagues' ), $period ),
				'type'  => 'numeric',
			];
		}

		if ( ! Sports_Leagues_Config::get_value( 'overtimes_hide' ) ) {
			$columns[] = [
				'name'  => 'home_ov1',
				'title' => __( 'Home OT', 'sports-leagues' ),
				'type'  => 'numeric',
			];
			$columns[] = [
				'name'  => 'away_ov1',
				'title' => __( 'Away OT', 'sports-leagues' ),
				'type'  => 'numeric',
			];
		}

		if ( ! Sports_Leagues_Config::get_value( 'standing_points_hide' ) ) {
			$columns[] = [
				'name'  => 'home_pts',
				'title' => __( 'Home Points', 'sports-leagues' ),
				'type'  => 'numeric',
			];
			$columns[] = [
				'name'  => 'away_pts',
				'title' => __( 'Away Points', 'sports-leagues' ),
				'type'  => 'numeric',
			];
		}

		if ( ! Sports_Leagues_Config::get_value( 'bonus_points_hide' ) ) {
			$columns[] = [
				'name'  => 'home_bpts',
				'title' => __( 'Home Bonus Points', 'sports-leagues' ),
				'type'  => 'numeric',
			];
			$columns[] = [
				'name'  => 'away_bpts',
				'title' => __( 'Away Bonus Points', 'sports-leagues' ),
				'type'  => 'numeric',
			];
		}

		$columns[] = [
			'name'  => 'aggtext',
			'title' => __( 'Aggregate Text', 'sports-leagues' ),
		];
		$columns[] = [
			'name'  => 'game_number',
			'title' => __( 'Game Number', 'sports-leagues' ),
			'type'  => 'numeric',
		];

		return $columns;
	}

	/**
	 * Stage, group and round lists of the Games grid. A stage is picked by ID; groups and rounds
	 * are distinct titles, because the grid's list is per column and the server resolves a title in the row's stage.
	 *
	 * @return array {stages: [{id, name}], groups: string[], rounds: string[]}
	 * @since 0.15.0
	 */
	private function get_game_stage_options(): array {

		$stages = [];
		$groups = [];
		$rounds = [];

		foreach ( $this->plugin->tournament->get_tournaments() as $tournament ) {
			foreach ( $tournament->stages as $stage ) {
				$stages[] = [
					'id'   => $stage->id,
					'name' => wp_specialchars_decode( $tournament->title . ' › ' . $stage->title ),
				];

				// array_column(): an older group can lack the title key
				$groups = array_merge( $groups, array_column( is_array( $stage->groups ) ? $stage->groups : [], 'title' ) );
				$rounds = array_merge( $rounds, array_column( is_array( $stage->rounds ) ? $stage->rounds : [], 'title' ) );
			}
		}

		$has_title = static fn( $title ): bool => '' !== (string) $title;

		return [
			'stages' => $stages,
			'groups' => array_values( array_unique( array_filter( $groups, $has_title ) ) ),
			'rounds' => array_values( array_unique( array_filter( $rounds, $has_title ) ) ),
		];
	}

	/**
	 * Venue list of the Games grid.
	 *
	 * @return array[] {id, name}
	 * @since 0.15.0
	 */
	private function get_venue_source(): array {

		$source = [];

		foreach ( $this->plugin->venue->get_venue_options() as $venue_id => $venue_title ) {
			$source[] = [
				'id'   => $venue_id,
				'name' => $venue_title,
			];
		}

		return $source;
	}

	/**
	 * Import one Games row.
	 *
	 * Doesn't fire `sports-leagues/game/after_save`: its listeners read the editor's form and treat
	 * a missing field as "cleared", so an import would delete the game's player statistics.
	 * Standings wait for recalculate_game_standings() at the end of the run.
	 *
	 * @param array $params Request params: mode, row_data.
	 *
	 * @return array {state, message, links, id}
	 * @since 0.15.0
	 */
	public function import_game( array $params ): array {

		$helper   = $this->plugin->helper;
		$row_data = isset( $params['row_data'] ) && is_array( $params['row_data'] ) ? $params['row_data'] : [];
		$cells    = $this->get_game_cells( $row_data );
		$kickoff  = $this->get_game_kickoff( $cells );

		if ( null === $kickoff ) {
			return $helper->get_import_error( __( 'Invalid Kickoff: use YYYY-MM-DD HH:MM', 'sports-leagues' ) );
		}

		if ( isset( $cells['venue'] ) && 'sl_venue' !== get_post_type( absint( $cells['venue'] ) ) ) {
			return $helper->get_import_error( __( 'Venue not found', 'sports-leagues' ) );
		}

		return 'insert' === ( $params['mode'] ?? '' ) ? $this->insert_game( $cells, $kickoff ) : $this->update_game( $cells, $kickoff );
	}

	/**
	 * Recalculate the standings of imported games, once per stage + group. The end of an import run.
	 *
	 * @param array $params Request params: game_ids.
	 *
	 * @return array {state, message, links, id}
	 * @since 0.15.0
	 */
	public function recalculate_game_standings( array $params ): array {

		global $wpdb;

		$game_ids = wp_parse_id_list( $params['game_ids'] ?? [] );

		if ( empty( $game_ids ) ) {
			return $this->plugin->helper->get_import_error( __( 'No games to recalculate', 'sports-leagues' ) );
		}

		$placeholders = implode( ',', array_fill( 0, count( $game_ids ), '%d' ) );

		// phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare -- $placeholders is a list of %d.
		$group_game_ids = $wpdb->get_col(
			$wpdb->prepare(
				"SELECT MIN( game_id ) FROM {$wpdb->prefix}sl_games WHERE game_id IN ( {$placeholders} ) GROUP BY stage_id, group_id",
				$game_ids
			)
		);
		// phpcs:enable WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare

		foreach ( $group_game_ids as $game_id ) {
			$this->plugin->standing->calculate_standing_prepare( (int) $game_id );
		}

		return [
			'state'   => 'updated',
			/* translators: %d: number of stage groups recalculated */
			'message' => sprintf( _n( '%d group recalculated', '%d groups recalculated', count( $group_game_ids ), 'sports-leagues' ), count( $group_game_ids ) ),
			'links'   => [],
			'id'      => 0,
		];
	}

	/**
	 * Non-empty, sanitized cells of a Games row. A score of 0 is a value, so no empty() here.
	 *
	 * @param array $row_data Import row.
	 *
	 * @return array Slug => string.
	 * @since 0.15.0
	 */
	private function get_game_cells( array $row_data ): array {

		$cells = [];

		foreach ( $row_data as $slug => $value ) {
			$value = is_scalar( $value ) ? trim( sanitize_text_field( (string) $value ) ) : '';

			if ( '' !== $value ) {
				$cells[ $slug ] = $value;
			}
		}

		return $cells;
	}

	/**
	 * Kickoff of a Games row as Y-m-d H:i:s.
	 *
	 * @param array $cells Row cells.
	 *
	 * @return string|null '' for an empty cell, null when invalid.
	 * @since 0.15.0
	 */
	private function get_game_kickoff( array $cells ): ?string {

		$kickoff = $cells['kickoff'] ?? '';

		if ( '' === $kickoff ) {
			return '';
		}

		if ( $this->plugin->helper->validate_date( $kickoff, 'Y-m-d H:i' ) ) {
			return $kickoff . ':00';
		}

		return $this->plugin->helper->validate_date( $kickoff ) ? $kickoff : null;
	}

	/**
	 * Insert one Games row. A game already there is skipped.
	 *
	 * @param array  $cells   Row cells.
	 * @param string $kickoff Kickoff, Y-m-d H:i:s or ''.
	 *
	 * @return array {state, message, links, id}
	 * @since 0.15.0
	 */
	private function insert_game( array $cells, string $kickoff ): array {

		$helper    = $this->plugin->helper;
		$team_home = absint( $cells['team_home'] ?? 0 );
		$team_away = absint( $cells['team_away'] ?? 0 );

		if ( 'sl_team' !== get_post_type( $team_home ) || 'sl_team' !== get_post_type( $team_away ) ) {
			return $helper->get_import_error( __( 'Home Team and Away Team must be existing teams', 'sports-leagues' ) );
		}

		if ( $team_home === $team_away ) {
			return $helper->get_import_error( __( 'Home Team and Away Team must be different', 'sports-leagues' ) );
		}

		$stage_id = $this->resolve_game_stage( $cells['stage'] ?? '' );

		if ( is_wp_error( $stage_id ) ) {
			return $helper->get_import_error( $stage_id->get_error_message() );
		}

		$group_id = $this->resolve_game_group( $stage_id, $cells['group'] ?? '' );

		if ( is_wp_error( $group_id ) ) {
			return $helper->get_import_error( $group_id->get_error_message() );
		}

		$round_id = $this->resolve_game_round( $stage_id, $cells['round'] ?? '' );

		if ( is_wp_error( $round_id ) ) {
			return $helper->get_import_error( $round_id->get_error_message() );
		}

		$scores = $this->get_game_scores( $cells, [], [] );

		if ( is_wp_error( $scores ) ) {
			return $helper->get_import_error( $scores->get_error_message() );
		}

		$status = $this->get_game_status( $cells, $scores['has_scores'], [ 'upcoming', '' ] );

		if ( is_wp_error( $status ) ) {
			return $helper->get_import_error( $status->get_error_message() );
		}

		$existing_id = $this->find_existing_game( $cells, $stage_id, $team_home, $team_away, $kickoff );

		if ( $existing_id ) {
			$result = $helper->get_import_result( $existing_id, true );

			$result['state'] = 'skipped';
			/* translators: %s: game title */
			$result['message'] = sprintf( __( 'Already there: %s', 'sports-leagues' ), get_post_field( 'post_title', $existing_id ) ); // Not get_the_title(): the grid shows text, an entity would print as typed

			return $result;
		}

		// The game data goes in after the insert: without _sl_fixed the publish transition neither writes the row nor recalculates.
		$game_id = wp_insert_post(
			wp_slash(
				[
					'post_title'  => sanitize_text_field( get_post_field( 'post_title', $team_home ) . ' - ' . get_post_field( 'post_title', $team_away ) ),
					'post_type'   => 'sl_game',
					'post_status' => 'publish',
					'post_author' => get_current_user_id(),
					'meta_input'  => [ '_sl_import_time' => current_time( 'mysql' ) ],
				]
			),
			true
		);

		if ( is_wp_error( $game_id ) ) {
			return $helper->get_import_error( $game_id->get_error_message() );
		}

		$game_data = array_merge(
			[
				'stage_id'       => $stage_id,
				'group_id'       => $group_id,
				'round_id'       => $round_id,
				'team_home'      => $team_home,
				'team_away'      => $team_away,
				'datetime'       => $kickoff,
				'status'         => $status[0],
				'special_status' => $status[1],
				'fixed'          => 'yes',
			],
			$this->get_game_detail_data( $cells ),
			$this->get_game_score_data( $scores )
		);

		$saved = $this->plugin->game->save_game_data( $game_id, $game_data, $this->get_game_save_opts() );

		if ( is_wp_error( $saved ) ) {
			return $helper->get_import_error( $saved->get_error_message() );
		}

		return $this->finish_game_save( $game_id, true );
	}

	/**
	 * Update one Games row. Empty cells leave stored values alone.
	 *
	 * @param array  $cells   Row cells.
	 * @param string $kickoff Kickoff, Y-m-d H:i:s or ''.
	 *
	 * @return array {state, message, links, id}
	 * @since 0.15.0
	 */
	private function update_game( array $cells, string $kickoff ): array {

		$game_id = $this->find_game_to_update( $cells );

		if ( ! $game_id ) {
			return $this->plugin->helper->get_import_error( __( 'Invalid Game ID or External Game ID', 'sports-leagues' ) );
		}

		return $this->apply_game_update( $game_id, $cells, $kickoff, [ '_sl_import_time' => current_time( 'mysql' ) ] );
	}

	/**
	 * Save a game's result outside the editor (Games list "Add result"): the Update path with only
	 * the score cells, so points and the away outcome come from Sport Setup as on an import. No
	 * import stamp. Standings are the caller's job.
	 *
	 * @param int   $game_id  Game post ID.
	 * @param array $row_data Cells: home_score, away_score, result (outcome slug). Others are ignored.
	 *
	 * @return array {state, message, links, id}
	 * @since 0.15.0
	 */
	public function update_game_result( int $game_id, array $row_data ): array {

		$cells = $this->get_game_cells( array_intersect_key( $row_data, array_flip( [ 'home_score', 'away_score', 'result' ] ) ) );

		return $this->apply_game_update( $game_id, $cells, '', [] );
	}

	/**
	 * Update a found game from row cells. Empty cells leave stored values alone.
	 *
	 * @param int    $game_id    Game post ID.
	 * @param array  $cells      Row cells.
	 * @param string $kickoff    Kickoff, Y-m-d H:i:s or ''.
	 * @param array  $extra_meta Meta written with the row's (meta key => value).
	 *
	 * @return array {state, message, links, id}
	 * @since 0.15.0
	 */
	private function apply_game_update( int $game_id, array $cells, string $kickoff, array $extra_meta ): array {

		$helper = $this->plugin->helper;

		if ( 'yes' !== get_post_meta( $game_id, '_sl_fixed', true ) ) {
			return $helper->get_import_error( __( 'This game is not set up yet', 'sports-leagues' ) );
		}

		$check_error = $this->get_game_check_error( $game_id, $cells );

		if ( '' !== $check_error ) {
			return $helper->get_import_error( $check_error );
		}

		$stage_id = (int) get_post_meta( $game_id, '_sl_stage_id', true );
		$round_id = isset( $cells['round'] ) ? $this->resolve_game_round( $stage_id, $cells['round'] ) : 0;

		if ( is_wp_error( $round_id ) ) {
			return $helper->get_import_error( $round_id->get_error_message() );
		}

		$stored_home = $this->get_stored_game_scores( $game_id, 'home' );
		$stored_away = $this->get_stored_game_scores( $game_id, 'away' );
		$scores      = $this->get_game_scores( $cells, $stored_home, $stored_away );

		if ( is_wp_error( $scores ) ) {
			return $helper->get_import_error( $scores->get_error_message() );
		}

		$stored_status = [ (string) get_post_meta( $game_id, '_sl_status', true ), (string) get_post_meta( $game_id, '_sl_special_status', true ) ];
		$status        = $this->get_game_status( $cells, $scores['has_scores'], $stored_status );

		if ( is_wp_error( $status ) ) {
			return $helper->get_import_error( $status->get_error_message() );
		}

		$game_data = $this->get_game_detail_data( $cells, $game_id );

		// Teams can't change on Update (checked above), so only a new kickoff renames the game.
		$rename = $kickoff && strtotime( $kickoff ) !== strtotime( (string) get_post_meta( $game_id, '_sl_datetime', true ) );

		if ( $round_id ) {
			$game_data['round_id'] = $round_id;
		}

		if ( $kickoff ) {
			$game_data['datetime'] = $kickoff;
		}

		if ( $status !== $stored_status ) {
			$game_data['status']         = $status[0];
			$game_data['special_status'] = $status[1];
		}

		if ( $scores['home'] !== $stored_home || $scores['away'] !== $stored_away ) {
			$game_data = array_merge( $game_data, $this->get_game_score_data( $scores ) );
		}

		// Reported live: a row that would change the status or the scores is refused, not saved without them.
		if ( ( isset( $game_data['status'] ) || isset( $game_data['scores_home'] ) ) && $this->plugin->game->is_live_locked( $game_id ) ) {
			return $helper->get_import_error( __( 'This game is being reported live. Its result is saved from the Live Desk.', 'sports-leagues' ) );
		}

		foreach ( $extra_meta as $meta_key => $meta_value ) {
			update_post_meta( $game_id, $meta_key, wp_slash( $meta_value ) );
		}

		$saved = $this->plugin->game->save_game_data( $game_id, $game_data, $this->get_game_save_opts() );

		if ( is_wp_error( $saved ) ) {
			return $helper->get_import_error( $saved->get_error_message() );
		}

		return $this->finish_game_save( $game_id, false, $rename );
	}

	/**
	 * After the meta is written: the sl_games row, the title + slug, the cache, the row result.
	 *
	 * @param int  $game_id     Game post ID.
	 * @param bool $insert_mode Insert (created) or Update (updated).
	 * @param bool $rename      Save the title + slug. False (a result save) keeps both, except a
	 *                          title the Game Title Generator fills with scores.
	 *
	 * @return array {state, message, links, id}
	 * @since 0.15.0
	 */
	private function finish_game_save( int $game_id, bool $insert_mode, bool $rename = true ): array {

		$this->plugin->game->update_title_after_save( $game_id, $rename );

		do_action( 'anwp_sl_edit_post', $game_id, get_post( $game_id ) );

		return $this->plugin->helper->get_import_result( $game_id, $insert_mode );
	}

	/**
	 * Teams, Stage and Group are checks on Update: moving a game would leave its old standing counting it.
	 *
	 * @param int   $game_id Game post ID.
	 * @param array $cells   Row cells.
	 *
	 * @return string Error message, '' when the row matches the game.
	 * @since 0.15.0
	 */
	private function get_game_check_error( int $game_id, array $cells ): string {

		if ( isset( $cells['team_home'] ) && absint( $cells['team_home'] ) !== (int) get_post_meta( $game_id, '_sl_team_home', true ) ) {
			return __( 'Home Team does not match this game', 'sports-leagues' );
		}

		if ( isset( $cells['team_away'] ) && absint( $cells['team_away'] ) !== (int) get_post_meta( $game_id, '_sl_team_away', true ) ) {
			return __( 'Away Team does not match this game', 'sports-leagues' );
		}

		$stage_id = (int) get_post_meta( $game_id, '_sl_stage_id', true );

		if ( isset( $cells['stage'] ) ) {
			$row_stage = $this->resolve_game_stage( $cells['stage'] );

			if ( is_wp_error( $row_stage ) ) {
				return $row_stage->get_error_message();
			}

			if ( $row_stage !== $stage_id ) {
				return __( 'Stage does not match this game', 'sports-leagues' );
			}
		}

		if ( isset( $cells['group'] ) ) {
			$row_group = $this->resolve_game_group( $stage_id, $cells['group'] );

			if ( is_wp_error( $row_group ) ) {
				return $row_group->get_error_message();
			}

			if ( (int) get_post_meta( $game_id, '_sl_group_id', true ) !== $row_group ) {
				return __( 'Group does not match this game', 'sports-leagues' );
			}
		}

		return '';
	}

	/**
	 * Game an Update row points at: by Game ID, else by External ID.
	 *
	 * @param array $cells Row cells.
	 *
	 * @return int Game post ID, 0 when there's none.
	 * @since 0.15.0
	 */
	private function find_game_to_update( array $cells ): int {

		if ( isset( $cells['game_id'] ) ) {
			$game_id = absint( $cells['game_id'] );

			return 'sl_game' === get_post_type( $game_id ) ? $game_id : 0;
		}

		return isset( $cells['game_external_id'] ) ? $this->get_game_id_by_external_id( $cells['game_external_id'] ) : 0;
	}

	/**
	 * Game an Insert row duplicates. A row with an External ID matches by it alone (a doubleheader
	 * isn't a duplicate), any other row by stage + teams + calendar day.
	 *
	 * @param array  $cells     Row cells.
	 * @param int    $stage_id  Stage ID.
	 * @param int    $team_home Home team ID.
	 * @param int    $team_away Away team ID.
	 * @param string $kickoff   Kickoff, Y-m-d H:i:s or ''.
	 *
	 * @return int Game post ID, 0 when there's none.
	 * @since 0.15.0
	 */
	private function find_existing_game( array $cells, int $stage_id, int $team_home, int $team_away, string $kickoff ): int {

		global $wpdb;

		if ( isset( $cells['game_external_id'] ) ) {
			return $this->get_game_id_by_external_id( $cells['game_external_id'] );
		}

		// A game with no kickoff holds the zero date: a range comparison is safe in strict SQL modes.
		if ( ! $kickoff ) {
			return (int) $wpdb->get_var(
				$wpdb->prepare(
					"SELECT game_id FROM {$wpdb->prefix}sl_games WHERE stage_id = %d AND home_team = %d AND away_team = %d AND kickoff < '1000-01-01' LIMIT 1",
					$stage_id,
					$team_home,
					$team_away
				)
			);
		}

		return (int) $wpdb->get_var(
			$wpdb->prepare(
				"SELECT game_id FROM {$wpdb->prefix}sl_games WHERE stage_id = %d AND home_team = %d AND away_team = %d AND kickoff BETWEEN %s AND %s LIMIT 1",
				$stage_id,
				$team_home,
				$team_away,
				substr( $kickoff, 0, 10 ) . ' 00:00:00',
				substr( $kickoff, 0, 10 ) . ' 23:59:59'
			)
		);
	}

	/**
	 * Game by its External ID.
	 *
	 * @param string $external_id External ID.
	 *
	 * @return int Game post ID, 0 when there's none.
	 * @since 0.15.0
	 */
	private function get_game_id_by_external_id( string $external_id ): int {

		global $wpdb;

		return (int) $wpdb->get_var(
			$wpdb->prepare(
				"SELECT pm.post_id
				FROM {$wpdb->postmeta} pm
				INNER JOIN {$wpdb->posts} p ON p.ID = pm.post_id
				WHERE pm.meta_key = '_sl_game_external_id' AND pm.meta_value = %s AND p.post_type = 'sl_game' AND p.post_status != 'trash'
				LIMIT 1",
				$external_id
			)
		);
	}

	/**
	 * Stage of a Games row: its ID, "Tournament › Stage", or a one-stage tournament's own name.
	 *
	 * @param string $value Stage cell.
	 *
	 * @return int|WP_Error Stage ID.
	 * @since 0.15.0
	 */
	private function resolve_game_stage( string $value ) {

		global $wpdb;

		$not_found = new WP_Error( 'sl_import_stage', __( 'Stage not found', 'sports-leagues' ) );

		if ( '' === $value ) {
			return $not_found;
		}

		$stages = $wpdb->get_results(
			"SELECT s.ID AS stage_id, s.post_parent AS tournament_id, s.post_title AS stage_title, t.post_title AS tournament_title
			FROM {$wpdb->posts} s
			INNER JOIN {$wpdb->posts} t ON t.ID = s.post_parent
			WHERE s.post_type = 'sl_tournament' AND s.post_status NOT IN ( 'trash', 'auto-draft' )"
		);

		foreach ( $stages as $stage ) {
			if ( (string) $stage->stage_id === $value ) {
				return (int) $stage->stage_id;
			}
		}

		$stage_counts = array_count_values( wp_list_pluck( $stages, 'tournament_id' ) );
		$label        = wp_specialchars_decode( $value );
		$matches      = [];

		foreach ( $stages as $stage ) {
			$tournament = wp_specialchars_decode( $stage->tournament_title );

			if ( $label === $tournament . ' › ' . wp_specialchars_decode( $stage->stage_title ) || ( 1 === $stage_counts[ $stage->tournament_id ] && $tournament === $label ) ) {
				$matches[] = (int) $stage->stage_id;
			}
		}

		if ( count( $matches ) > 1 ) {
			return new WP_Error( 'sl_import_stage', __( 'More than one stage has this name: use its ID', 'sports-leagues' ) );
		}

		return $matches[0] ?? $not_found;
	}

	/**
	 * Group of a Games row: empty = the stage's only group.
	 *
	 * @param int    $stage_id Stage ID.
	 * @param string $value    Group cell: ID or title.
	 *
	 * @return int|WP_Error Group ID.
	 * @since 0.15.0
	 */
	private function resolve_game_group( int $stage_id, string $value ) {
		return $this->resolve_stage_part(
			$stage_id,
			'_sl_groups',
			$value,
			__( 'This stage has several groups: fill in Group', 'sports-leagues' ),
			__( 'Group not found in this stage', 'sports-leagues' )
		);
	}

	/**
	 * Round of a Games row: empty = the stage's only round.
	 *
	 * @param int    $stage_id Stage ID.
	 * @param string $value    Round cell: ID or title.
	 *
	 * @return int|WP_Error Round ID.
	 * @since 0.15.0
	 */
	private function resolve_game_round( int $stage_id, string $value ) {
		return $this->resolve_stage_part(
			$stage_id,
			'_sl_rounds',
			$value,
			__( 'This stage has several rounds: fill in Round', 'sports-leagues' ),
			__( 'Round not found in this stage', 'sports-leagues' )
		);
	}

	/**
	 * A group or round of a stage, by ID or title.
	 *
	 * @param int    $stage_id    Stage ID.
	 * @param string $meta_key    `_sl_groups` or `_sl_rounds`.
	 * @param string $value       Cell value.
	 * @param string $empty_error Error for an empty cell when the stage doesn't have exactly one.
	 * @param string $found_error Error for a value the stage doesn't have.
	 *
	 * @return int|WP_Error Group or round ID.
	 * @since 0.15.0
	 */
	private function resolve_stage_part( int $stage_id, string $meta_key, string $value, string $empty_error, string $found_error ) {

		$items = json_decode( (string) get_post_meta( $stage_id, $meta_key, true ) );
		$items = is_array( $items ) ? $items : [];

		if ( '' === $value ) {
			return 1 === count( $items ) ? (int) $items[0]->id : new WP_Error( 'sl_import_stage_part', $empty_error );
		}

		foreach ( [ 'id', 'title' ] as $field ) {
			foreach ( $items as $item ) {
				if ( (string) ( $item->{$field} ?? '' ) === $value ) {
					return (int) $item->id;
				}
			}
		}

		return new WP_Error( 'sl_import_stage_part', $found_error );
	}

	/**
	 * Both sides' scores after a row: the row's cells merged over what's stored, outcome and points included.
	 *
	 * @param array $cells Row cells.
	 * @param array $home  Stored home scores.
	 * @param array $away  Stored away scores.
	 *
	 * @return array|WP_Error {home, away, has_scores}
	 * @since 0.15.0
	 */
	private function get_game_scores( array $cells, array $home, array $away ) {

		$options        = $this->plugin->helper->get_outcome_options();
		$scores         = [
			'home' => $home,
			'away' => $away,
		];
		$stored_outcome = (string) ( $home['outcome'] ?? '' );
		$has_scores     = isset( $cells['home_score'] ) || isset( $cells['away_score'] );
		$outcome        = $stored_outcome;

		foreach ( array_keys( $scores ) as $side ) {
			foreach ( $cells as $slug => $value ) {
				$key = str_starts_with( $slug, $side . '_' ) ? substr( $slug, strlen( $side ) + 1 ) : '';

				if ( 'score' === $key ) {
					$scores[ $side ]['final'] = $value;
				} elseif ( 'bpts' === $key || preg_match( '/^(p|ov)\d+$/', $key ) ) {
					$scores[ $side ][ $key ] = $value;
				}
			}
		}

		if ( isset( $cells['result'] ) ) {
			if ( ! isset( $options[ $cells['result'] ] ) ) {
				return new WP_Error( 'sl_import_result', __( 'Unknown Result', 'sports-leagues' ) );
			}

			$outcome = $cells['result'];
		} elseif ( $has_scores ) {
			$outcome = $this->get_outcome_from_scores( $scores['home']['final'] ?? '', $scores['away']['final'] ?? '', $stored_outcome );

			if ( is_wp_error( $outcome ) ) {
				return $outcome;
			}
		}

		$flipped = '' !== $stored_outcome && $outcome !== $stored_outcome;

		if ( '' !== $outcome && $outcome !== $stored_outcome ) {
			$scores['home']['outcome'] = $outcome;
			$scores['away']['outcome'] = $options[ $outcome ]['opp'];
		}

		foreach ( array_keys( $scores ) as $side ) {
			$side_outcome = (string) ( $scores[ $side ]['outcome'] ?? '' );

			if ( isset( $cells[ $side . '_pts' ] ) ) {
				$scores[ $side ]['pts'] = $cells[ $side . '_pts' ];
			} elseif ( '' !== $side_outcome && ( $flipped || '' === (string) ( $scores[ $side ]['pts'] ?? '' ) ) ) {
				$scores[ $side ]['pts'] = (string) $options[ $side_outcome ]['points'];
			}
		}

		$scores['has_scores'] = $has_scores;

		return $scores;
	}

	/**
	 * Home outcome when the row has scores and no Result: regular time, unless a stored
	 * outcome (an overtime win, say) already has the same side winning.
	 *
	 * @param string $home_final     Home final score.
	 * @param string $away_final     Away final score.
	 * @param string $stored_outcome Stored home outcome.
	 *
	 * @return string|WP_Error Home outcome.
	 * @since 0.15.0
	 */
	private function get_outcome_from_scores( string $home_final, string $away_final, string $stored_outcome ) {

		if ( ! is_numeric( $home_final ) || ! is_numeric( $away_final ) ) {
			return new WP_Error( 'sl_import_scores', __( 'Fill in both scores as numbers, or set a Result', 'sports-leagues' ) );
		}

		if ( (float) $home_final === (float) $away_final ) {
			return new WP_Error( 'sl_import_scores', __( 'Level scores need a Result', 'sports-leagues' ) );
		}

		$suffix = (float) $home_final > (float) $away_final ? '_win' : '_loss';

		return str_ends_with( $stored_outcome, $suffix ) ? $stored_outcome : 'ft' . $suffix;
	}

	/**
	 * Status of a game after a row.
	 *
	 * @param array $cells      Row cells.
	 * @param bool  $has_scores The row has a score.
	 * @param array $stored     Current [ status, special status ].
	 *
	 * @return array|WP_Error [ status, special status ]
	 * @since 0.15.0
	 */
	private function get_game_status( array $cells, bool $has_scores, array $stored ) {

		$status = $cells['status'] ?? '';

		if ( '' === $status ) {
			return $has_scores ? [ 'finished', '' ] : $stored;
		}

		if ( in_array( $status, [ 'finished', 'upcoming' ], true ) ) {
			return [ $status, '' ];
		}

		if ( array_key_exists( $status, $this->plugin->game->get_special_statuses() ) ) {
			return [ 'upcoming', $status ];
		}

		return new WP_Error( 'sl_import_status', __( 'Unknown Status', 'sports-leagues' ) );
	}

	/**
	 * Stored scores of one side.
	 *
	 * @param int    $game_id Game post ID.
	 * @param string $side    home or away.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	private function get_stored_game_scores( int $game_id, string $side ): array {

		$scores = json_decode( (string) get_post_meta( $game_id, '_sl_scores_' . $side, true ), true );

		return is_array( $scores ) ? $scores : [];
	}

	/**
	 * Game data of the score fields ( save_game_data() keys ).
	 *
	 * @param array $scores {home, away}
	 *
	 * @return array
	 * @since 0.15.0
	 */
	private function get_game_score_data( array $scores ): array {
		return [
			'scores_home' => $scores['home'],
			'scores_away' => $scores['away'],
		];
	}

	/**
	 * Game data of the plain columns in a row ( save_game_data() keys ).
	 *
	 * @param array $cells   Row cells.
	 * @param int   $game_id Updated game, 0 on Insert.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	private function get_game_detail_data( array $cells, int $game_id = 0 ): array {

		$columns = [
			'game_external_id' => 'external_id',
			'venue'            => 'venue_id',
			'attendance'       => 'attendance',
			'game_day'         => 'gameday',
			'game_number'      => 'game_number',
			'aggtext'          => 'aggtext',
		];

		$data = [];

		foreach ( $columns as $slug => $key ) {
			if ( isset( $cells[ $slug ] ) ) {
				$data[ $key ] = $cells[ $slug ];
			}
		}

		// The External ID is a match key: an Update never hands one game's ID to another.
		if ( $game_id && isset( $data['external_id'] ) && ! in_array( $this->get_game_id_by_external_id( $data['external_id'] ), [ 0, $game_id ], true ) ) {
			unset( $data['external_id'] );
		}

		return $data;
	}

	/**
	 * save_game_data() options for an import row: standings once at the end of the run
	 * ( recalculate_game_standings() ), the cache after the title in finish_game_save().
	 *
	 * @return array
	 * @since 0.15.0
	 */
	private function get_game_save_opts(): array {
		return [
			'recalc' => false,
			'cache'  => false,
		];
	}

	/*
	|--------------------------------------------------------------------
	| Export
	|--------------------------------------------------------------------
	*/

	/**
	 * Send a type's CSV and stop. `sl_export` = type, `columns[]` = column slugs in file order
	 * (none = all columns), `tournament` = only that tournament's games.
	 *
	 * @since 0.15.0
	 */
	public function download_csv() {

		// phpcs:ignore WordPress.Security.NonceVerification.Recommended -- presence gate only; the nonce is checked below.
		if ( empty( $_GET['sl_export'] ) || ! is_admin() || ! current_user_can( 'manage_options' ) ) {
			return;
		}

		check_admin_referer( 'sl_export', 'sl_nonce' );

		$slug = sanitize_key( wp_unslash( $_GET['sl_export'] ) );
		$page = $this->get_export_page( $slug );

		if ( empty( $page ) ) {
			return;
		}

		// phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- only slugs found in the type's own column list are used.
		$names         = isset( $_GET['columns'] ) && is_array( $_GET['columns'] ) ? wp_unslash( $_GET['columns'] ) : [];
		$columns       = $this->get_export_columns( $page, $names );
		$tournament_id = isset( $_GET['tournament'] ) ? absint( $_GET['tournament'] ) : 0;

		nocache_headers();
		header( 'Content-Type: text/csv; charset=utf-8' );
		header( 'Content-Disposition: attachment; filename=' . $slug . '.csv' );

		$handle = fopen( 'php://output', 'w' ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_system_operations_fopen

		$this->write_csv( $handle, array_column( $columns, 'title' ), $this->get_export_rows( $page, $columns, $tournament_id ) );

		fclose( $handle ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_system_operations_fclose

		exit;
	}

	/**
	 * One type of get_pages() by slug.
	 *
	 * @param string $slug Type slug.
	 *
	 * @return array Empty for an unknown type.
	 * @since 0.15.0
	 */
	public function get_export_page( string $slug ): array {

		foreach ( $this->get_pages() as $page ) {
			if ( $slug === $page['slug'] ) {
				return $page;
			}
		}

		return [];
	}

	/**
	 * Columns of a file: the asked slugs in the asked order, unknown ones dropped. None asked
	 * (or none known) = every column of the type.
	 *
	 * @param array $page  Type, see get_pages().
	 * @param array $names Column slugs.
	 *
	 * @return array[]
	 * @since 0.15.0
	 */
	public function get_export_columns( array $page, array $names ): array {

		$by_name = array_column( $page['columns'], null, 'name' );
		$columns = [];

		foreach ( $names as $name ) {
			if ( is_string( $name ) && isset( $by_name[ $name ] ) ) {
				$columns[ $name ] = $by_name[ $name ];
			}
		}

		return $columns ? array_values( $columns ) : $page['columns'];
	}

	/**
	 * Rows of a file, read a page of posts at a time: published + hidden posts by ID, Games only
	 * when set up. A list cell is written as its label, so the row pastes back into the grid.
	 *
	 * @param array $page          Type, see get_pages().
	 * @param array $columns       Columns, see get_export_columns().
	 * @param int   $tournament_id Games of this tournament only; 0 = all.
	 * @param int   $per_page      Posts per query.
	 *
	 * @return Generator Rows, cells in column order.
	 * @since 0.15.0
	 */
	public function get_export_rows( array $page, array $columns, int $tournament_id = 0, int $per_page = self::EXPORT_PAGE_SIZE ): Generator {

		$this->export_stage_cells = [];

		$labels  = $this->get_export_labels( $columns );
		$is_game = 'sl_game' === $page['post_type'];
		$paged   = 1;

		$query_args = [
			'post_type'              => $page['post_type'],
			'post_status'            => [ 'publish', 'sl-hidden' ],
			'orderby'                => 'ID',
			'order'                  => 'ASC',
			'posts_per_page'         => $per_page,
			'no_found_rows'          => true,
			'update_post_term_cache' => false,
		];

		if ( $is_game ) {
			$query_args['meta_query'] = [ // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query
				[
					'key'   => '_sl_fixed',
					'value' => 'yes',
				],
			];

			if ( $tournament_id ) {
				$query_args['meta_query'][] = [
					'key'   => '_sl_tournament_id',
					'value' => $tournament_id,
				];
			}
		}

		do {
			$query_args['paged'] = $paged++;

			$posts = get_posts( $query_args );

			/** @var WP_Post $post */
			foreach ( $posts as $post ) {
				$values = $is_game ? $this->get_game_export_values( $post->ID ) : $this->get_entity_export_values( $page, $post );
				$row    = [];

				foreach ( $columns as $column ) {
					$value = $values[ $column['name'] ] ?? '';
					$row[] = is_scalar( $value ) && isset( $labels[ $column['name'] ][ (string) $value ] ) ? $labels[ $column['name'] ][ (string) $value ] : $value;
				}

				yield $row;
			}

			$full_page = count( $posts ) === $per_page;

			// The posts and meta of a page aren't needed again: a big export stays at one page of memory
			if ( $full_page ) {
				wp_cache_flush_runtime();
			}
		} while ( $full_page );
	}

	/**
	 * Labels of the list columns, by stored value. A label two options share is left out, so that
	 * value is written as its ID, which the grid and the importer both take. Stage is worked out per game.
	 *
	 * @param array $columns Columns.
	 *
	 * @return array Column slug => [ value => label ].
	 * @since 0.15.0
	 */
	private function get_export_labels( array $columns ): array {

		$labels = [];

		foreach ( $columns as $column ) {
			if ( 'stage' === $column['name'] || empty( $column['source'] ) || ! is_array( $column['source'] ) ) {
				continue;
			}

			$names = [];

			foreach ( $column['source'] as $option ) {
				if ( is_array( $option ) && isset( $option['id'], $option['name'] ) ) {
					$names[ (string) $option['id'] ] = (string) $option['name'];
				}
			}

			$counts = array_count_values( $names );

			$labels[ $column['name'] ] = array_filter(
				$names,
				static function ( $name ) use ( $counts ) {
					return 1 === $counts[ $name ];
				}
			);
		}

		return $labels;
	}

	/**
	 * Stored values of a team, player, staff member, official or venue, by column slug.
	 *
	 * @param array   $page Type, see get_pages().
	 * @param WP_Post $post Post.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	private function get_entity_export_values( array $page, WP_Post $post ): array {

		$meta_keys = [
			'teams'     => [
				'abbreviation'     => '_sl_abbr',
				'city'             => '_sl_city',
				'country'          => '_sl_nationality',
				'address'          => '_sl_address',
				'website'          => '_sl_website',
				'founded'          => '_sl_founded',
				'team_external_id' => '_sl_team_external_id',
			],
			'players'   => [
				'short_name'         => '_sl_short_name',
				'full_name'          => '_sl_full_name',
				'weight'             => '_sl_weight',
				'height'             => '_sl_height',
				'position'           => '_sl_position',
				'current_team'       => '_sl_current_team',
				'national_team'      => '_sl_national_team',
				'place_of_birth'     => '_sl_place_of_birth',
				'date_of_birth'      => '_sl_date_of_birth',
				'date_of_death'      => '_sl_date_of_death',
				'country_of_birth'   => '_sl_country_of_birth',
				'bio'                => '_sl_bio',
				'player_external_id' => '_sl_player_external_id',
			],
			'staff'     => [
				'short_name'        => '_sl_short_name',
				'current_team'      => '_sl_current_team',
				'job_title'         => '_sl_job_title',
				'place_of_birth'    => '_sl_place_of_birth',
				'date_of_birth'     => '_sl_date_of_birth',
				'bio'               => '_sl_bio',
				'staff_external_id' => '_sl_staff_external_id',
			],
			'officials' => [
				'short_name'           => '_sl_short_name',
				'place_of_birth'       => '_sl_place_of_birth',
				'date_of_birth'        => '_sl_date_of_birth',
				'bio'                  => '_sl_bio',
				'official_external_id' => '_sl_official_external_id',
			],
			'venues'    => [
				'address'           => '_sl_address',
				'city'              => '_sl_city',
				'website'           => '_sl_website',
				'capacity'          => '_sl_capacity',
				'opened'            => '_sl_opened',
				'description'       => '_sl_description',
				'venue_external_id' => '_sl_venue_external_id',
			],
		];

		$values = [];

		foreach ( $meta_keys[ $page['slug'] ] ?? [] as $name => $meta_key ) {
			$values[ $name ] = get_post_meta( $post->ID, $meta_key, true );
		}

		foreach ( $page['columns'] as $column ) {
			if ( 'name' === ( $column['sl_tool'] ?? '' ) ) {
				$values[ $column['name'] ] = $post->post_title;
			} elseif ( 'id' === ( $column['sl_tool'] ?? '' ) ) {
				$values[ $column['name'] ] = $post->ID;
			}
		}

		if ( 'teams' === $page['slug'] ) {
			// The editor stores "no" as empty; empty = unchanged on the way back
			$values['is_national_team'] = 'yes' === get_post_meta( $post->ID, '_sl_is_national_team', true ) ? 'yes' : '';
		} else {
			$nationality = get_post_meta( $post->ID, '_sl_nationality', true );
			$nationality = is_array( $nationality ) ? array_values( $nationality ) : [];

			$values['nationality_1'] = $nationality[0] ?? '';
			$values['nationality_2'] = $nationality[1] ?? '';
		}

		$custom_fields = get_post_meta( $post->ID, '_sl_custom_fields', true );

		foreach ( is_array( $custom_fields ) ? $custom_fields : [] as $label => $value ) {
			$values[ 'cf__' . $label ] = $value;
		}

		return $values;
	}

	/**
	 * Stored values of a game, by column slug (the row contract of the Games import).
	 *
	 * @param int $game_id Game post ID.
	 *
	 * @return array
	 * @since 0.15.0
	 */
	private function get_game_export_values( int $game_id ): array {

		$stage_id = (int) get_post_meta( $game_id, '_sl_stage_id', true );
		$venue_id = absint( get_post_meta( $game_id, '_sl_venue_id', true ) );
		$kickoff  = (string) get_post_meta( $game_id, '_sl_datetime', true );

		// The zero date fails the check. Whole minutes go out as YYYY-MM-DD HH:MM, the grid's format.
		if ( ! $this->plugin->helper->validate_date( $kickoff ) ) {
			$kickoff = '';
		} elseif ( str_ends_with( $kickoff, ':00' ) ) {
			$kickoff = substr( $kickoff, 0, 16 );
		}

		// A special status the import doesn't know goes out empty, so an Update keeps it
		$status  = (string) get_post_meta( $game_id, '_sl_status', true );
		$special = (string) get_post_meta( $game_id, '_sl_special_status', true );

		if ( array_key_exists( $special, $this->plugin->game->get_special_statuses() ) ) {
			$status = $special;
		} elseif ( '' !== $special || ! in_array( $status, [ 'finished', 'upcoming' ], true ) ) {
			$status = '';
		}

		$values = [
			'game_id'          => $game_id,
			'game_external_id' => get_post_meta( $game_id, '_sl_game_external_id', true ),
			'stage'            => $this->get_export_stage_cell( $stage_id ),
			'group'            => $this->get_export_stage_part_cell( $stage_id, '_sl_groups', (int) get_post_meta( $game_id, '_sl_group_id', true ) ),
			'round'            => $this->get_export_stage_part_cell( $stage_id, '_sl_rounds', (int) get_post_meta( $game_id, '_sl_round_id', true ) ),
			'game_day'         => get_post_meta( $game_id, '_sl_gameday', true ),
			'kickoff'          => $kickoff,
			'team_home'        => get_post_meta( $game_id, '_sl_team_home', true ),
			'team_away'        => get_post_meta( $game_id, '_sl_team_away', true ),
			'venue'            => $venue_id && 'sl_venue' === get_post_type( $venue_id ) ? $venue_id : '',
			'attendance'       => get_post_meta( $game_id, '_sl_attendance', true ),
			'status'           => $status,
			'aggtext'          => get_post_meta( $game_id, '_sl_aggtext', true ),
			'game_number'      => get_post_meta( $game_id, '_sl_game_number', true ),
		];

		foreach ( [ 'home', 'away' ] as $side ) {
			$scores = $this->get_stored_game_scores( $game_id, $side );

			$values[ $side . '_score' ] = $scores['final'] ?? '';

			foreach ( $scores as $key => $value ) {
				if ( in_array( $key, [ 'pts', 'bpts' ], true ) || preg_match( '/^(p|ov)\d+$/', (string) $key ) ) {
					$values[ $side . '_' . $key ] = $value;
				}
			}

			if ( 'home' === $side ) {
				$values['result'] = $scores['outcome'] ?? '';
			}
		}

		return $values;
	}

	/**
	 * Stage cell of a game: "Tournament › Stage", or the stage ID when that label wouldn't find
	 * this stage again (two stages share it, or the import's cleaning changes it).
	 *
	 * @param int $stage_id Stage ID.
	 *
	 * @return string
	 * @since 0.15.0
	 */
	private function get_export_stage_cell( int $stage_id ): string {

		$key = 'stage-' . $stage_id;

		if ( ! isset( $this->export_stage_cells[ $key ] ) ) {
			$stage      = $stage_id ? get_post( $stage_id ) : null;
			$tournament = $stage ? get_post( $stage->post_parent ) : null;
			$cell       = '';

			if ( $stage && $tournament && 'sl_tournament' === $tournament->post_type ) {
				$label = wp_specialchars_decode( $tournament->post_title . ' › ' . $stage->post_title );
				$cell  = $this->resolve_game_stage( trim( sanitize_text_field( $label ) ) ) === $stage_id ? $label : (string) $stage_id;
			}

			$this->export_stage_cells[ $key ] = $cell;
		}

		return $this->export_stage_cells[ $key ];
	}

	/**
	 * Group or round cell of a game: its title, or its ID when the title is empty or wouldn't find
	 * it again. Empty when the stage doesn't have it (an Update then neither checks nor writes it).
	 *
	 * @param int    $stage_id Stage ID.
	 * @param string $meta_key `_sl_groups` or `_sl_rounds`.
	 * @param int    $part_id  Group or round ID.
	 *
	 * @return string
	 * @since 0.15.0
	 */
	private function get_export_stage_part_cell( int $stage_id, string $meta_key, int $part_id ): string {

		$key = $meta_key . '-' . $stage_id . '-' . $part_id;

		if ( ! isset( $this->export_stage_cells[ $key ] ) ) {
			$items = $stage_id && $part_id ? json_decode( (string) get_post_meta( $stage_id, $meta_key, true ) ) : [];
			$cell  = '';

			foreach ( is_array( $items ) ? $items : [] as $item ) {
				if ( (int) ( $item->id ?? 0 ) !== $part_id ) {
					continue;
				}

				$title = (string) ( $item->title ?? '' );
				$clean = trim( sanitize_text_field( $title ) );
				$cell  = '' !== $clean && $this->resolve_stage_part( $stage_id, $meta_key, $clean, '', '' ) === $part_id ? $title : (string) $part_id;
				break;
			}

			$this->export_stage_cells[ $key ] = $cell;
		}

		return $this->export_stage_cells[ $key ];
	}

	/**
	 * Tournament filter of the Games export: the set-up games per tournament.
	 *
	 * @return array {total, items: [{id, title, count}]}
	 * @since 0.15.0
	 */
	private function get_export_tournaments(): array {

		global $wpdb;

		$rows = $wpdb->get_results(
			"SELECT t.meta_value AS tournament_id, COUNT(*) AS games
			FROM {$wpdb->posts} p
			INNER JOIN {$wpdb->postmeta} f ON f.post_id = p.ID AND f.meta_key = '_sl_fixed' AND f.meta_value = 'yes'
			LEFT JOIN {$wpdb->postmeta} t ON t.post_id = p.ID AND t.meta_key = '_sl_tournament_id'
			WHERE p.post_type = 'sl_game' AND p.post_status IN ( 'publish', 'sl-hidden' )
			GROUP BY t.meta_value"
		);

		$total = 0;
		$items = [];

		foreach ( $rows as $row ) {
			$total     += (int) $row->games;
			$tournament = $row->tournament_id ? get_post( absint( $row->tournament_id ) ) : null;

			if ( $tournament && 'sl_tournament' === $tournament->post_type ) {
				$items[] = [
					'id'    => $tournament->ID,
					'title' => wp_specialchars_decode( $tournament->post_title ),
					'count' => (int) $row->games,
				];
			}
		}

		return [
			'total' => $total,
			'items' => array_values( wp_list_sort( $items, 'title' ) ),
		];
	}

	/**
	 * Write a CSV: UTF-8 BOM (Excel), then the header and rows, every cell through the formula guard.
	 *
	 * @param resource $handle Open stream.
	 * @param array    $header Header cells.
	 * @param iterable $rows   Rows.
	 *
	 * @since 0.15.0
	 */
	public function write_csv( $handle, array $header, iterable $rows ): void {

		fwrite( $handle, "\xEF\xBB\xBF" ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_system_operations_fwrite

		fputcsv( $handle, array_map( [ $this, 'csv_sanitize_cell' ], $header ), ',', '"', '' );

		foreach ( $rows as $row ) {
			fputcsv( $handle, array_map( [ $this, 'csv_sanitize_cell' ], $row ), ',', '"', '' );
		}
	}

	/**
	 * Neutralize spreadsheet formula injection in a CSV cell: a value that begins (after optional
	 * whitespace) with =, +, - or @ gets a leading single quote. remove_formula_guard() undoes it on import.
	 *
	 * @param mixed $value Cell value.
	 *
	 * @return string
	 * @since 0.15.0 Moved from Sports_Leagues_Helper.
	 */
	public function csv_sanitize_cell( $value ): string {

		if ( is_null( $value ) ) {
			$value = '';
		} elseif ( is_bool( $value ) ) {
			$value = $value ? '1' : '0';
		} elseif ( is_array( $value ) || is_object( $value ) ) {
			$value = (string) wp_json_encode( $value );
		} else {
			$value = (string) $value;
		}

		$value = str_replace( "\0", '', $value );

		if ( preg_match( '/^\s*[=\+\-@]/u', $value ) ) {
			$value = "'" . $value;
		}

		return $value;
	}

	/**
	 * Undo csv_sanitize_cell() on an imported cell: a leading ' goes only when a formula character
	 * follows, so an exported "@riverside" comes back as it was and "'t Hooft" stays.
	 *
	 * @param mixed $value Cell value.
	 *
	 * @return mixed
	 * @since 0.15.0
	 */
	public function remove_formula_guard( $value ) {
		return is_string( $value ) && preg_match( '/^\'\s*[=\+\-@]/u', $value ) ? substr( $value, 1 ) : $value;
	}
}
